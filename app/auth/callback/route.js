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
  
  console.log('Supabase URL available:', !!supabaseUrl);
  console.log('Supabase Key available:', !!supabaseAnonKey);
  
  // If we have a code, exchange it for session
  if (code) {
    console.log('Code received:', code.substring(0, 20) + '...');
    
    if (supabaseUrl && supabaseAnonKey && !supabaseUrl.includes('placeholder')) {
      const supabase = createClient(supabaseUrl, supabaseAnonKey, {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
          detectSessionInUrl: false
        }
      });
      
      try {
        console.log('Attempting to exchange code for session...');
        const { data, error: sessionError } = await supabase.auth.exchangeCodeForSession(code);
        
        if (sessionError) {
          console.error('Session exchange error:', sessionError);
          console.error('Error name:', sessionError.name);
          console.error('Error message:', sessionError.message);
          console.error('Error status:', sessionError.status);
          return NextResponse.redirect(`${origin}/login?error=session_error&message=${encodeURIComponent(sessionError.message)}`);
        }
        
        if (data?.session) {
          console.log('Session created successfully for:', data.session.user?.email);
          
          // Create response with redirect
          const response = NextResponse.redirect(`${origin}${next}`);
          
          // Set the Supabase auth cookies using their standard format
          const projectRef = supabaseUrl.match(/https:\/\/([^.]+)/)?.[1] || 'supabase';
          const cookieName = `sb-${projectRef}-auth-token`;
          const maxAge = 60 * 60 * 24 * 365; // 1 year
          
          // Store the full session as a cookie
          const sessionData = JSON.stringify({
            access_token: data.session.access_token,
            refresh_token: data.session.refresh_token,
            expires_at: data.session.expires_at,
            expires_in: data.session.expires_in,
            token_type: data.session.token_type,
            user: data.session.user
          });
          
          response.cookies.set(cookieName, sessionData, {
            path: '/',
            secure: true,
            sameSite: 'lax',
            httpOnly: false, // Client needs to read this
            maxAge
          });
          
          console.log('Cookie set:', cookieName);
          return response;
        }
      } catch (err) {
        console.error('Unexpected error:', err);
        console.error('Error stack:', err.stack);
        return NextResponse.redirect(`${origin}/login?error=unexpected&message=${encodeURIComponent(err.message || 'Unknown error')}`);
      }
    } else {
      console.error('Supabase not configured properly');
      return NextResponse.redirect(`${origin}/login?error=config&message=Supabase%20not%20configured`);
    }
  }
  
  // No code received - just redirect to next location
  console.log('No code in callback, redirecting to next location...');
  return NextResponse.redirect(`${origin}${next}`);
}
