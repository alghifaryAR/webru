import { NextResponse } from 'next/server';

export async function GET(request) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'NOT_SET';
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'NOT_SET';
  
  return NextResponse.json({
    supabaseUrl: supabaseUrl ? supabaseUrl.substring(0, 30) + '...' : 'NOT_SET',
    supabaseAnonKeyPrefix: supabaseAnonKey ? supabaseAnonKey.substring(0, 20) + '...' : 'NOT_SET',
    nodeEnv: process.env.NODE_ENV,
    hasUrl: !!supabaseUrl && !supabaseUrl.includes('placeholder'),
    hasKey: !!supabaseAnonKey && !supabaseAnonKey.includes('placeholder'),
  });
}
