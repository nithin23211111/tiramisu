"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { MenuSection } from "@/components/menu-section"
import { PriceChartSection } from "@/components/price-chart-section"
import { ReviewsSection } from "@/components/reviews-section"
import { OrderSection } from "@/components/order-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import type { MenuItem } from "@/lib/menu-data"
import { submitOrder } from "./actions/submitOrder"

export default function Home() {
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null)
  const [selectedSize, setSelectedSize] = useState<string>("300ml")

  const handleSelectItem = (item: MenuItem, size: string) => {
    setSelectedItem(item)
    setSelectedSize(size)
  }

  const handleClearSelection = () => {
    setSelectedItem(null)
    setSelectedSize("300ml")
  }

  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <AboutSection />
      <MenuSection onSelectItem={handleSelectItem} />
      <PriceChartSection />
      <ReviewsSection />
      <OrderSection
        selectedItem={selectedItem}
        selectedSize={selectedSize}
        onClearSelection={handleClearSelection}
        onSubmitOrder={submitOrder}
      />
      <ContactSection />
      <Footer />
    </main>
  )
}
