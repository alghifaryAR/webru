import { createBrowserClient } from '@supabase/ssr';

let supabaseClient = null;

export function createSupabaseBrowserClient() {
  if (supabaseClient) return supabaseClient;
  
  supabaseClient = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
  
  return supabaseClient;
}

// Export for backward compatibility
export const supabase = createSupabaseBrowserClient();
export const isSupabaseConfigured = () => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return url && key && !url.includes('placeholder') && !key.includes('placeholder');
};
