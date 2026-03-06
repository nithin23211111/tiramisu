"use server"

import { createClient } from "@supabase/supabase-js"

type SubmitReviewResult = { success: true } | { success: false; error: string }

export async function submitReview(formData: FormData): Promise<SubmitReviewResult> {
  const supabaseUrl = process.env.SUPABASE_URL
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!supabaseUrl || !serviceRoleKey) {
    return { success: false, error: "Missing Supabase server env. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY." }
  }

  const name = String(formData.get("name") ?? "").trim()
  const ratingRaw = Number(formData.get("rating"))
  const review = String(formData.get("review") ?? "").trim()
  const photo = formData.get("photo")

  if (!name || !review || !Number.isFinite(ratingRaw)) {
    return { success: false, error: "Please provide your name, rating, and review." }
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    global: { fetch: globalThis.fetch },
    auth: { persistSession: false },
  })

  let imageUrl: string | null = null

  if (photo instanceof File && photo.size > 0) {
    const fileExt = photo.name.includes(".") ? photo.name.split(".").pop() : "jpg"
    const fileName = `${Date.now()}.${fileExt}`

    const { error: uploadError } = await supabase.storage.from("reviews").upload(fileName, photo, {
      contentType: photo.type || "image/jpeg",
      upsert: false,
    })

    if (uploadError) {
      console.error("[submitReview] Storage upload error:", uploadError)
      return { success: false, error: "Failed to upload image. Please try again." }
    }

    const {
      data: { publicUrl },
    } = supabase.storage.from("reviews").getPublicUrl(fileName)

    imageUrl = publicUrl
  }

  const createdAt = new Date().toISOString()

  const { error } = await supabase.from("reviews").insert([
    {
      name,
      rating: ratingRaw,
      review,
      image_url: imageUrl,
      created_at: createdAt,
    },
  ])

  if (error) {
    console.error("[submitReview] Supabase error:", {
      message: error.message,
      code: error.code,
      details: error.details,
      hint: error.hint,
    })
    return { success: false, error: error.message || "Failed to submit review. Please try again." }
  }

  return { success: true }
}
