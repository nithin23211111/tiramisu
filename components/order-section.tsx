"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { menuItems, sizeOptions, type MenuItem } from "@/lib/menu-data"
import type { OrderPayload, OrderResult } from "@/app/actions/submitOrder"

// Replace with your actual WhatsApp number (with country code, no + or spaces)
const WHATSAPP_NUMBER = "917039476580"

interface OrderSectionProps {
  selectedItem: MenuItem | null
  selectedSize: string
  onClearSelection: () => void
  onSubmitOrder: (payload: OrderPayload) => Promise<OrderResult>
}

export function OrderSection({ selectedItem, selectedSize, onClearSelection, onSubmitOrder }: OrderSectionProps) {
  const [formData, setFormData] = useState({
    customerName: "",
    phone: "",
    productId: "",
    size: "300ml",
    quantity: 1,
    deliveryDate: "",
    notes: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState("")

  // Update form when menu item is selected
  useEffect(() => {
    if (selectedItem) {
      setFormData((prev) => ({
        ...prev,
        productId: selectedItem.id,
        size: selectedSize || "300ml",
      }))
      // Scroll to order section
      document.getElementById("order")?.scrollIntoView({ behavior: "smooth" })
    }
  }, [selectedItem, selectedSize])

  const selectedProduct = menuItems.find((item) => item.id === formData.productId)
  const price = selectedProduct ? selectedProduct.prices[formData.size as keyof typeof selectedProduct.prices] : 0
  const totalPrice = price * formData.quantity

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitMessage("")

    if (!selectedProduct) {
      setSubmitMessage("Please select a product")
      setIsSubmitting(false)
      return
    }

    const productName = `${selectedProduct.name} (${selectedProduct.category === "sponge" ? "Sponge" : "Ladyfinger"})`

    try {
      // Order is saved server-side only via Server Action (no direct Supabase or secrets on client).
      const orderPayload = {
        name: formData.customerName,
        phone: formData.phone,
        product_name: productName,
        size: formData.size,
        quantity: formData.quantity,
        delivery_date: formData.deliveryDate,
        notes: formData.notes || null,
      }

      const result = await onSubmitOrder(orderPayload)

      // Only redirect to WhatsApp after a successful insert (result.id from server)
      if (!result.id) {
        setSubmitMessage("Order may not have been saved. Please try again.")
        return
      }

      // Create WhatsApp message
      const message = `Hi! I'd like to place an order:

*Order Details*
Name: ${formData.customerName}
Phone: ${formData.phone}

*Product*
${productName}
Size: ${formData.size}
Quantity: ${formData.quantity}
Price: ₹${totalPrice}

*Delivery Date*
${new Date(formData.deliveryDate).toLocaleDateString("en-IN", {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric",
})}

${formData.notes ? `*Special Notes*\n${formData.notes}` : ""}

Thank you!`

      const encodedMessage = encodeURIComponent(message)
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`

      setSubmitMessage("Order saved! Redirecting to WhatsApp...")

      // Open WhatsApp only after successful insert
      window.open(whatsappUrl, "_blank")

      // Reset form
      setFormData({
        customerName: "",
        phone: "",
        productId: "",
        size: "300ml",
        quantity: 1,
        deliveryDate: "",
        notes: "",
      })
      onClearSelection()
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to save order. Please try again."
      console.error("[Order] Submit failed:", err)
      setSubmitMessage(message.includes("fetch") ? "Network error. Please check your connection and try again." : message)
    } finally {
      setIsSubmitting(false)
    }
  }

  // Get minimum date (tomorrow)
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  const minDate = tomorrow.toISOString().split("T")[0]

  return (
    <section id="order" className="py-16 md:py-24 bg-card">
      <div className="max-w-2xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="inline-block text-sm uppercase tracking-widest text-primary font-medium mb-4">
            Place Your Order
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground">Order Fresh Tiramisu</h2>
          <p className="text-muted-foreground mt-4">
            Fill in your details below and we&apos;ll confirm your order via WhatsApp
          </p>
        </div>

        <Card>
          <CardContent className="p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="customerName">Your Name *</Label>
                  <Input
                    id="customerName"
                    value={formData.customerName}
                    onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                    required
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                    pattern="^[6-9][0-9]{9}$"
                    maxLength={10}
                    inputMode="numeric"
                    onInvalid={(e) => {
                      e.currentTarget.setCustomValidity("Enter a valid 10-digit mobile number.")
                    }}
                    onInput={(e) => e.currentTarget.setCustomValidity("")}
                    placeholder="Enter your phone number"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="product">Select Product *</Label>
                <Select
                  value={formData.productId}
                  onValueChange={(value) => setFormData({ ...formData, productId: value })}
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a tiramisu" />
                  </SelectTrigger>
                  <SelectContent>
                    <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                      Sponge-Based
                    </div>
                    {menuItems
                      .filter((item) => item.category === "sponge")
                      .map((item) => (
                        <SelectItem key={item.id} value={item.id}>
                          {item.name}
                        </SelectItem>
                      ))}
                    <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide mt-2">
                      Ladyfinger-Based
                    </div>
                    {menuItems
                      .filter((item) => item.category === "ladyfinger")
                      .map((item) => (
                        <SelectItem key={item.id} value={item.id}>
                          {item.name}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="size">Size *</Label>
                  <Select value={formData.size} onValueChange={(value) => setFormData({ ...formData, size: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {sizeOptions.map((size) => (
                        <SelectItem key={size} value={size}>
                          {size}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="quantity">Quantity *</Label>
                  <Input
                    id="quantity"
                    type="number"
                    min={1}
                    max={20}
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: Number.parseInt(e.target.value) || 1 })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="deliveryDate">Delivery Date *</Label>
                  <Input
                    id="deliveryDate"
                    type="date"
                    min={minDate}
                    value={formData.deliveryDate}
                    onChange={(e) => setFormData({ ...formData, deliveryDate: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="notes">Special Notes (Optional)</Label>
                <Textarea
                  id="notes"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Any special requests or dietary requirements..."
                  rows={3}
                />
              </div>

              {/* Price Summary */}
              {selectedProduct && (
                <div className="bg-secondary/50 p-4 rounded-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">
                      {selectedProduct.name} ({formData.size}) x {formData.quantity}
                    </span>
                    <span className="font-serif text-xl text-foreground">₹{totalPrice}</span>
                  </div>
                </div>
              )}

              <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
                {isSubmitting ? "Processing..." : "Order via WhatsApp"}
              </Button>

              {submitMessage && (
                <p
                  className={`text-sm text-center ${
                    submitMessage.includes("Redirecting") ? "text-green-600" : "text-destructive"
                  }`}
                >
                  {submitMessage}
                </p>
              )}
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
