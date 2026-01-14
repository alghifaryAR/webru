import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function GET(request) {
  const url = new URL(request.url);
  const { searchParams, origin } = url;
  
  // Debug: log all params
  console.log('=== AUTH CALLBACK DEBUG ===');
  console.log('Full URL:', request.url);
  console.log('All params:', Object.fromEntries(searchParams.entries()));
  
  const code = searchParams.get('code');
  const error = searchParams.get('error');
  const error_description = searchParams.get('error_description');
  const next = searchParams.get('next') || '/dashboard';
  
  // Handle OAuth errors
  if (error) {
    console.error('OAuth error:', error, error_description);
    return NextResponse.redirect(`${origin}/login?error=${encodeURIComponent(error)}&message=${encodeURIComponent(error_description || '')}`);
  }
  
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  
  // If we have a code, exchange it for session
  if (code) {
    console.log('Code received, exchanging for session...');
    
    if (supabaseUrl && supabaseAnonKey && !supabaseUrl.includes('placeholder')) {
      // Use simple client - the browser will handle session via onAuthStateChange
      const supabase = createClient(supabaseUrl, supabaseAnonKey);
      
      try {
        const { data, error: sessionError } = await supabase.auth.exchangeCodeForSession(code);
        
        if (sessionError) {
          console.error('Session exchange error:', sessionError.message);
          return NextResponse.redirect(`${origin}/login?error=session_error&message=${encodeURIComponent(sessionError.message)}`);
        }
        
        if (data?.session) {
          console.log('Session created successfully for:', data.session.user?.email);
          
          // Create response with redirect
          const response = NextResponse.redirect(`${origin}${next}`);
          
          // Set cookies manually for both access and refresh tokens
          const maxAge = 60 * 60 * 24 * 365; // 1 year
          
          response.cookies.set('sb-access-token', data.session.access_token, {
            path: '/',
            secure: true,
            sameSite: 'lax',
            maxAge
          });
          
          if (data.session.refresh_token) {
            response.cookies.set('sb-refresh-token', data.session.refresh_token, {
              path: '/',
              secure: true,
              sameSite: 'lax',
              maxAge
            });
          }
          
          return response;
        }
      } catch (err) {
        console.error('Unexpected error:', err);
        return NextResponse.redirect(`${origin}/login?error=unexpected&message=${encodeURIComponent(err.message || 'Unknown error')}`);
      }
    }
  }
  
  // No code received - just redirect to next location
  console.log('No code in callback, redirecting to next location...');
  return NextResponse.redirect(`${origin}${next}`);
}
