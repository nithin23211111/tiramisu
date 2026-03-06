import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MessageCircle, Instagram, MapPin, Clock } from "lucide-react"

// Replace with your actual WhatsApp number (with country code, no + or spaces)
const WHATSAPP_NUMBER = "7039476580"
const INSTAGRAM_HANDLE = "deekshamissu"

export function ContactSection() {
  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="inline-block text-sm uppercase tracking-widest text-primary font-medium mb-4">
            Get in Touch
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground">Contact Us</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* WhatsApp */}
          <Card className="text-center">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-serif text-lg text-foreground mb-2">WhatsApp</h3>
              <p className="text-muted-foreground text-sm mb-4">Message us for orders and inquiries</p>
              <Button asChild variant="outline" size="sm">
                <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">
                  Chat Now
                </a>
              </Button>
            </CardContent>
          </Card>

          {/* Instagram */}
          <Card className="text-center">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Instagram className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-serif text-lg text-foreground mb-2">Instagram</h3>
              <p className="text-muted-foreground text-sm mb-4">Follow us for updates and more</p>
              <Button asChild variant="outline" size="sm">
                <a href={`https://www.instagram.com/${INSTAGRAM_HANDLE}?igsh=b2FmOWQ5Z2hza3F2`} target="_blank" rel="noopener noreferrer">
                  @{INSTAGRAM_HANDLE}
                </a>
              </Button>
            </CardContent>
          </Card>

          {/* Location */}
          <Card className="text-center">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-serif text-lg text-foreground mb-2">Location</h3>
              <p className="text-muted-foreground text-sm">
                Home-based bakery
                <br />
                Delivery available in select areas
              </p>
            </CardContent>
          </Card>

          {/* Hours */}
          <Card className="text-center">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-serif text-lg text-foreground mb-2">Order Hours</h3>
              <p className="text-muted-foreground text-sm">
                Mon - Sat: 10am - 6pm
                <br />
                Sunday: Closed
                <br />
                (pre-order required)
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
