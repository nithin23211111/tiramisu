import { createBrowserClient } from "@supabase/ssr"

let client: ReturnType<typeof createBrowserClient> | null = null

export function createClient() {
  if (client) return client

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!url || !anonKey) {
    const msg =
      "Missing Supabase env. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local (or your env)."
    if (typeof window !== "undefined") console.error("[Supabase]", msg)
    throw new Error(msg)
  }

  // Temporary: log URL at runtime so we can confirm client-side env in browser console
  if (typeof window !== "undefined") {
    console.log("[Supabase] Client-side URL:", url)
  }

  client = createBrowserClient(url, anonKey)

  return client
}
