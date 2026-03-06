"use client"

import type React from "react"

import { useState } from "react"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { menuItems, type MenuItem } from "@/lib/menu-data"
import { Leaf, ChevronLeft, ChevronRight, X } from "lucide-react"

interface MenuSectionProps {
  onSelectItem: (item: MenuItem, size: string) => void
}

function ImageLightbox({
  isOpen,
  imageSrc,
  imageAlt,
  onClose,
}: {
  isOpen: boolean
  imageSrc: string
  imageAlt: string
  onClose: () => void
}) {
  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 animate-in fade-in duration-200"
      onClick={onClose}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose()
      }}
      tabIndex={0}
      role="dialog"
      aria-modal="true"
      aria-label="Image preview"
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 transition-colors"
        aria-label="Close image preview"
      >
        <X className="h-6 w-6" />
      </button>

      {/* Image container */}
      <div
        className="relative max-w-5xl w-full h-full flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative w-full h-full max-h-[90vh]">
          <Image
            src={imageSrc || "/placeholder.svg"}
            alt={imageAlt}
            fill
            className="object-contain"
            sizes="(max-width: 1280px) 90vw, 1280px"
          />
        </div>
      </div>
    </div>
  )
}

function ImageGallery({ images, name }: { images: string[]; name: string }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  const handleImageClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    setLightboxOpen(true)
  }

  return (
    <>
      <div className="relative mb-4">
        <div
          className="relative w-full overflow-hidden rounded-lg bg-muted cursor-pointer group"
          style={{ aspectRatio: "4 / 3" }}
          onClick={handleImageClick}
        >
          <Image
            src={images[currentIndex] || "/placeholder.svg"}
            alt={`${name} - Image ${currentIndex + 1}`}
            fill
            className="object-cover transition-all duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
            <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm font-medium">
              Click to enlarge
            </span>
          </div>
        </div>

        {/* Navigation Arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={(e) => {
                e.stopPropagation()
                prevImage()
              }}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background rounded-full p-1.5 shadow-md transition-colors z-10"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-4 w-4 text-foreground" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                nextImage()
              }}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background rounded-full p-1.5 shadow-md transition-colors z-10"
              aria-label="Next image"
            >
              <ChevronRight className="h-4 w-4 text-foreground" />
            </button>
          </>
        )}

        {/* Dots Indicator */}
        {images.length > 1 && (
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={(e) => {
                  e.stopPropagation()
                  setCurrentIndex(index)
                }}
                className={`h-2 w-2 rounded-full transition-colors ${
                  index === currentIndex ? "bg-primary" : "bg-background/60"
                }`}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      <ImageLightbox
        isOpen={lightboxOpen}
        imageSrc={images[currentIndex] || "/placeholder.svg"}
        imageAlt={`${name} - Image ${currentIndex + 1}`}
        onClose={() => setLightboxOpen(false)}
      />
    </>
  )
}

export function MenuSection({ onSelectItem }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<"sponge" | "ladyfinger">("ladyfinger")

  const filteredItems = menuItems.filter((item) => item.category === activeCategory)

  return (
    <section id="menu" className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="inline-block text-sm uppercase tracking-widest text-primary font-medium mb-4">Our Menu</span>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-6">Handcrafted Tiramisu Collection</h2>

          {/* Category Tabs */}
          <div className="flex justify-center gap-4">
            <Button
              variant={activeCategory === "sponge" ? "default" : "outline"}
              onClick={() => setActiveCategory("sponge")}
            >
              Sponge-Based
            </Button>
            <Button
              variant={activeCategory === "ladyfinger" ? "default" : "outline"}
              onClick={() => setActiveCategory("ladyfinger")}
            >
              Ladyfinger-Based
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {filteredItems.map((item) => (
            <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <ImageGallery images={item.images} name={item.name} />

                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-serif text-xl text-foreground flex items-center gap-2">
                      {item.name}
                      {item.isEggless && (
                        <Badge variant="secondary" className="text-xs">
                          <Leaf className="h-3 w-3 mr-1" />
                          Eggless
                        </Badge>
                      )}
                    </h3>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{item.description}</p>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(item.prices).map(([size, price]) => (
                    <Button
                      key={size}
                      variant="outline"
                      size="sm"
                      className="text-xs bg-transparent"
                      onClick={() => onSelectItem(item, size)}
                    >
                      {size} — ₹{price}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
