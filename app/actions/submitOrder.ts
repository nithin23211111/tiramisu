"use server"

import { createClient } from "@supabase/supabase-js"
import { menuItems, sizeOptions, type Size } from "@/lib/menu-data"

export type OrderResult = { success: true; id: string } | { success: false; error: string }
type OrderInput = FormData | Record<string, unknown>
const phoneRegex = /^[6-9][0-9]{9}$/

function isFormData(input: unknown): input is FormData {
  return typeof FormData !== "undefined" && input instanceof FormData
}

function getField(input: OrderInput, key: string): unknown {
  if (isFormData(input)) {
    return input.get(key)
  }
  return input[key]
}

function debugInput(input: OrderInput): Record<string, unknown> {
  if (isFormData(input)) {
    return Object.fromEntries(input)
  }
  return input
}

function toPositiveInteger(value: unknown, fieldName: string): number {
  const raw = typeof value === "string" ? value.trim() : value
  const parsed = typeof raw === "number" ? raw : Number(raw)

  if (!Number.isFinite(parsed) || !Number.isInteger(parsed) || parsed < 1) {
    throw new Error(`${fieldName} must be a positive integer.`)
  }

  return parsed
}

function toDateString(value: unknown): string {
  if (value === null || value === undefined) {
    throw new Error("delivery_date is required.")
  }

  if (typeof value === "string") {
    const trimmed = value.trim()
    if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
      return trimmed
    }

    const parsed = new Date(trimmed)
    if (!Number.isNaN(parsed.getTime())) {
      return parsed.toISOString().slice(0, 10)
    }
  }

  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10)
  }

  throw new Error("delivery_date must be a valid date.")
}

function parseProductNameAndCategory(productLabel: string): { name: string; category: "sponge" | "ladyfinger" } {
  const match = productLabel.match(/^(.*)\s\((Sponge|Ladyfinger)\)$/i)
  if (match) {
    return {
      name: match[1].trim(),
      category: match[2].toLowerCase() === "sponge" ? "sponge" : "ladyfinger",
    }
  }

  return { name: productLabel.trim(), category: "sponge" }
}

function toSize(value: unknown): Size {
  const size = String(value ?? "").trim()
  if (!sizeOptions.includes(size as Size)) {
    throw new Error(`size must be one of: ${sizeOptions.join(", ")}`)
  }
  return size as Size
}

function calculatePrice(productLabel: string, size: Size, quantity: number): number {
  const { name, category } = parseProductNameAndCategory(productLabel)

  const menuItem =
    menuItems.find((item) => item.name === name && item.category === category) ??
    menuItems.find((item) => item.name === name)

  if (!menuItem) {
    throw new Error(`Unknown product_name: ${productLabel}`)
  }

  const unitPrice = menuItem.prices[size]
  if (!Number.isFinite(unitPrice)) {
    throw new Error(`No price configured for product "${productLabel}" and size "${size}".`)
  }

  return unitPrice * quantity
}

export async function submitOrder(formData: OrderInput): Promise<OrderResult> {
  console.log("FORM DATA:", debugInput(formData))

  const url = process.env.SUPABASE_URL
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!url || typeof url !== "string") {
    console.error("[Order Action] Missing or invalid SUPABASE_URL.")
    throw new Error("Server configuration error: SUPABASE_URL is required.")
  }

  if (!serviceRoleKey || typeof serviceRoleKey !== "string") {
    console.error("[Order Action] Missing or invalid SUPABASE_SERVICE_ROLE_KEY.")
    throw new Error("Server configuration error: SUPABASE_SERVICE_ROLE_KEY is required.")
  }

  const supabase = createClient(url, serviceRoleKey, {
    global: { fetch: globalThis.fetch },
    auth: { persistSession: false },
  })

  try {
    const customerName = String(getField(formData, "customer_name") ?? getField(formData, "name") ?? "").trim()
    const phoneNumber = String(getField(formData, "phone_number") ?? getField(formData, "phone") ?? "").trim()
    const product = String(getField(formData, "product_name") ?? "").trim()
    const size = toSize(getField(formData, "size"))
    const quantity = toPositiveInteger(getField(formData, "quantity"), "quantity")
    const deliveryDate = toDateString(getField(formData, "delivery_date"))
    const notesRaw = getField(formData, "notes")
    const notes = typeof notesRaw === "string" && notesRaw.trim() ? notesRaw.trim() : null
    const price = calculatePrice(product, size, quantity)

    if (!customerName || !phoneNumber || !product || !size) {
      console.error("[Order Action] Validation failed.", {
        customer_name: customerName,
        phone_number: phoneNumber,
        product,
        size,
      })
      throw new Error("customer_name, phone_number, product_name, and size are required.")
    }
    if (!phoneRegex.test(phoneNumber)) {
      console.error("[Order Action] Validation failed: invalid phone_number.", {
        phone_number: phoneNumber,
      })
      return { success: false, error: "Enter a valid 10-digit mobile number." }
    }

    const row = {
      customer_name: customerName,
      phone_number: phoneNumber,
      product,
      size,
      quantity,
      delivery_date: deliveryDate,
      notes,
      price,
    }

    console.log("[Order Action] Inserting row:", row)

    const { data, error } = await supabase.from("orders").insert([row]).select("id").single()

    if (error) {
      console.error("[Order Action] Supabase insert error:", {
        message: error.message,
        code: error.code,
        details: error.details,
        hint: error.hint,
      })

      const detailedMessage = [error.message, error.details, error.hint].filter(Boolean).join(" | ")
      throw new Error(detailedMessage || "Failed to save order.")
    }

    if (!data?.id) {
      console.error("[Order Action] Insert returned no id.", { data })
      throw new Error("Insert succeeded but no order id was returned.")
    }

    console.log("[Order Action] Order inserted successfully:", { id: data.id })
    return { success: true, id: data.id }
  } catch (error) {
    if (error instanceof Error) {
      console.error("[Order Action] submitOrder failed:", {
        message: error.message,
        stack: error.stack,
        formData: debugInput(formData),
      })
      throw error
    }

    console.error("[Order Action] submitOrder failed with non-Error value:", {
      error,
      formData: debugInput(formData),
    })
    throw new Error("Unexpected error while submitting order.")
  }
}
