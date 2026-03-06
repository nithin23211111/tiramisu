"use server"

import { createClient } from "@supabase/supabase-js"

export type OrderPayload = {
  name: string
  phone: string
  product_name: string
  size: string
  quantity: number
  delivery_date: string
  notes: string | null
}

export type OrderResult =
  | { success: true; id: string }
  | { success: false; error: string }

export async function submitOrder(payload: OrderPayload): Promise<OrderResult> {
  const url = process.env.SUPABASE_URL
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!url || typeof url !== "string") {
    console.error("[Order Action] Missing or invalid SUPABASE_URL. Add SUPABASE_URL to .env.local (e.g. https://your-project.supabase.co)")
    throw new Error("Server configuration error: SUPABASE_URL is required.")
  }
  if (!serviceRoleKey || typeof serviceRoleKey !== "string") {
    console.error("[Order Action] Missing or invalid SUPABASE_SERVICE_ROLE_KEY. Add it to .env.local (from Supabase Dashboard → API)")
    throw new Error("Server configuration error: SUPABASE_SERVICE_ROLE_KEY is required.")
  }

  const trimmed = url.trim()
  const supabaseUrl = trimmed.startsWith("http://") || trimmed.startsWith("https://")
    ? trimmed
    : `https://${trimmed}`

  console.log("[Order Action] SUPABASE_URL defined:", !!url, "| absolute URL:", supabaseUrl)

  try {
    const supabase = createClient(supabaseUrl, serviceRoleKey, {
      global: { fetch: globalThis.fetch },
      auth: { persistSession: false },
    })

    const { data, error } = await supabase
      .from("orders")
      .insert([payload])
      .select("id")
      .single()

    if (error) {
      console.error("[Order Action] Supabase insert error:", JSON.stringify({
        message: error.message,
        code: error.code,
        details: error.details,
        hint: error.hint,
      }, null, 2))
      return {
        success: false,
        error: error.message ?? "Failed to save order. Please try again.",
      }
    }

    if (!data?.id) {
      console.error("[Order Action] Insert returned no id")
      return { success: false, error: "Order may not have been saved. Please try again." }
    }

    return { success: true, id: data.id }
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error"
    const cause = err instanceof Error && "cause" in err ? String((err as Error & { cause?: unknown }).cause) : ""
    console.error("[Order Action] Exception:", message, cause || "", err)
    throw err
  }
}
