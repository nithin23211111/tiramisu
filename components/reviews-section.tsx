"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Star, X, ImageIcon } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { submitReview } from "@/app/actions/submitReview"

interface Review {
  id: string
  name: string
  rating: number
  review: string
  image_url: string | null
  created_at: string
}

// Sample review images for display (fallback)
const reviewImages = [
  "/tiramisu-dessert-customer-photo-1.jpg",
  "/tiramisu-jar-with-spoon-customer-review.jpg",
  "/homemade-tiramisu-happy-customer-photo.jpg",
  "/classic-tiramisu-dessert-review-photo.jpg",
  "/salted-caramel-tiramisu-customer-photo.jpg",
  "/filter-coffee-tiramisu-review-image.jpg",
]

export function ReviewsSection() {
  const [reviews, setReviews] = useState<Review[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    rating: 5,
    review: "",
  })
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [lightboxImage, setLightboxImage] = useState<string | null>(null)
  const [submitMessage, setSubmitMessage] = useState("")

  const supabase = createClient()

  useEffect(() => {
    fetchReviews()
  }, [])

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl)
      }
    }
  }, [previewUrl])

  async function fetchReviews() {
    try {
      const { data, error } = await supabase
        .from("reviews")
        .select("id, name, rating, review, image_url, created_at")
        .order("created_at", { ascending: false })

      if (error) throw error
      setReviews(data || [])
    } catch (error) {
      console.log("[v0] Error fetching reviews:", error)
    } finally {
      setIsLoading(false)
    }
  }

  function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setSubmitMessage("Image must be less than 5MB")
        return
      }
      if (!file.type.startsWith("image/")) {
        setSubmitMessage("Please select an image file")
        return
      }
      setSelectedFile(file)
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl)
      }
      setPreviewUrl(URL.createObjectURL(file))
      setSubmitMessage("")
    }
  }

  function removePhoto() {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl)
    }
    setSelectedFile(null)
    setPreviewUrl(null)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitMessage("")

    try {
      const payload = new FormData()
      payload.set("name", formData.name)
      payload.set("rating", String(formData.rating))
      payload.set("review", formData.review)
      if (selectedFile) {
        payload.set("photo", selectedFile)
      }

      const result = await submitReview(payload)
      if (!result.success) {
        throw new Error(result.error)
      }

      setSubmitMessage("Thank you for your review!")
      setFormData({ name: "", rating: 5, review: "" })
      removePhoto()
      fetchReviews()
    } catch (error) {
      console.log("[v0] Error submitting review:", error)
      const message = error instanceof Error ? error.message : "Failed to submit review. Please try again."
      setSubmitMessage(message)
    } finally {
      setIsSubmitting(false)
    }
  }

  const allPhotos = [...reviews.filter((r) => r.image_url).map((r) => r.image_url!), ...reviewImages]

  return (
    <section id="reviews" className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="inline-block text-sm uppercase tracking-widest text-primary font-medium mb-4">
            Testimonials
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground">What Our Customers Say</h2>
        </div>

        {/* Review Photos Gallery */}
        <div className="grid grid-cols-3 md:grid-cols-6 gap-2 mb-12">
          {allPhotos.slice(0, 12).map((img, idx) => (
            <button
              key={idx}
              onClick={() => setLightboxImage(img)}
              className="aspect-square rounded-sm overflow-hidden focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <img
                src={img || "/placeholder.svg"}
                alt={`Customer review ${idx + 1}`}
                className="object-cover w-full h-full hover:scale-105 transition-transform cursor-pointer"
              />
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Reviews List */}
          <div className="space-y-4">
            <h3 className="font-serif text-xl text-foreground mb-4">Recent Reviews</h3>
            {isLoading ? (
              <p className="text-muted-foreground">Loading reviews...</p>
            ) : reviews.length === 0 ? (
              <p className="text-muted-foreground">No reviews yet. Be the first to leave one!</p>
            ) : (
              <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                {reviews.map((review) => (
                  <Card key={review.id}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-foreground">{review.name}</span>
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${i < review.rating ? "fill-primary text-primary" : "text-muted"}`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-muted-foreground text-sm">{review.review}</p>
                      {review.image_url && (
                        <button
                          onClick={() => setLightboxImage(review.image_url)}
                          className="mt-2 rounded overflow-hidden focus:outline-none focus:ring-2 focus:ring-primary"
                        >
                          <img
                            src={review.image_url || "/placeholder.svg"}
                            alt={`${review.name}'s photo`}
                            className="h-32 w-auto object-cover hover:opacity-90 transition-opacity cursor-pointer"
                          />
                        </button>
                      )}
                      <p className="text-xs text-muted-foreground mt-2">
                        {new Date(review.created_at).toLocaleDateString()}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Review Form */}
          <div>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-serif text-xl text-foreground mb-4">Leave a Review</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="name">Your Name</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      placeholder="Enter your name"
                    />
                  </div>

                  <div>
                    <Label>Rating</Label>
                    <div className="flex gap-1 mt-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setFormData({ ...formData, rating: star })}
                          className="p-1"
                        >
                          <Star
                            className={`h-6 w-6 ${
                              star <= formData.rating ? "fill-primary text-primary" : "text-muted"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="review">Your Review</Label>
                    <Textarea
                      id="review"
                      value={formData.review}
                      onChange={(e) => setFormData({ ...formData, review: e.target.value })}
                      required
                      placeholder="Share your experience with our tiramisu..."
                      rows={4}
                    />
                  </div>

                  <div>
                    <Label htmlFor="photo">Add a Photo (optional)</Label>
                    {!previewUrl ? (
                      <label
                        htmlFor="photo"
                        className="mt-1 flex items-center justify-center gap-2 border-2 border-dashed border-muted rounded-md p-6 cursor-pointer hover:border-primary transition-colors"
                      >
                        <ImageIcon className="h-6 w-6 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">Click to upload photo (max 5MB)</span>
                        <input id="photo" type="file" accept="image/*" onChange={handleFileSelect} className="hidden" />
                      </label>
                    ) : (
                      <div className="mt-1 relative rounded-md overflow-hidden">
                        <img
                          src={previewUrl || "/placeholder.svg"}
                          alt="Preview"
                          className="w-full h-48 object-cover"
                        />
                        <button
                          type="button"
                          onClick={removePhoto}
                          className="absolute top-2 right-2 bg-destructive text-destructive-foreground rounded-full p-1 hover:bg-destructive/90"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </div>

                  <Button type="submit" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? "Submitting..." : "Submit Review"}
                  </Button>

                  {submitMessage && (
                    <p
                      className={`text-sm text-center ${
                        submitMessage.includes("Thank") ? "text-green-600" : "text-destructive"
                      }`}
                    >
                      {submitMessage}
                    </p>
                  )}
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {lightboxImage && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <button
            onClick={() => setLightboxImage(null)}
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors"
            aria-label="Close"
          >
            <X className="h-8 w-8" />
          </button>
          <img
            src={lightboxImage || "/placeholder.svg"}
            alt="Review photo"
            className="max-w-full max-h-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  )
}
