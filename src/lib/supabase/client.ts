
import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    if (typeof window !== 'undefined') {
        console.error("CRITICAL: Supabase keys are missing in .env.local. Authentication will not work.");
    }
    // Return a client with dummy values to prevent crash, but calls will fail
    return createBrowserClient(
      url || "https://example.supabase.co",
      key || "example-key"
    )
  }

  return createBrowserClient(url, key)
}
