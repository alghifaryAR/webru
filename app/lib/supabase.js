import { createBrowserClient } from '@supabase/ssr';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key';

// Check if Supabase is properly configured
export const isSupabaseConfigured = () => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  return url && !url.includes('placeholder') && !url.includes('your-project');
};

// Client-side Supabase client with SSR cookie support
let browserClient = null;

export const supabase = (() => {
  if (typeof window !== 'undefined') {
    // Browser environment - use SSR client for cookie handling
    if (!browserClient && isSupabaseConfigured()) {
      browserClient = createBrowserClient(supabaseUrl, supabaseAnonKey);
    }
    return browserClient || createClient(supabaseUrl, supabaseAnonKey);
  }
  // Server environment - use regular client
  return createClient(supabaseUrl, supabaseAnonKey);
})();

// For direct access when needed
export const getSupabaseClient = () => {
  if (typeof window !== 'undefined' && isSupabaseConfigured()) {
    if (!browserClient) {
      browserClient = createBrowserClient(supabaseUrl, supabaseAnonKey);
    }
    return browserClient;
  }
  return createClient(supabaseUrl, supabaseAnonKey);
};

// Server-side Supabase client with service role (for API routes)
export const createServerSupabaseClient = () => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || 'placeholder-key';
  
  return createClient(url, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  });
};

// Alias for backward compatibility
export const createServerClient = createServerSupabaseClient;
