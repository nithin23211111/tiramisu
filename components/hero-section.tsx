import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section id="home" className="pt-24 pb-16 md:pt-32 md:pb-24">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="inline-block text-sm uppercase tracking-widest text-primary font-medium">
              Homemade with Love
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight text-foreground text-balance">
              Authentic Italian Tiramisu, Made Fresh
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-md">
              Experience the delicate layers of mascarpone cream, espresso-soaked sponge, and the finest cocoa — crafted
              with passion in our home kitchen.
            </p>
            <div className="flex gap-4 pt-2">
              <Button asChild size="lg">
                <a href="#order">Order Now</a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="#menu">View Menu</a>
              </Button>
            </div>
          </div>

          {/* Bestseller Images */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="relative aspect-[4/5] rounded-sm overflow-hidden shadow-lg">
                <img src="/elegant-tiramisu-in-glass-jar-with-cocoa-dusting.jpg" alt="Classic Tiramisu" className="object-cover w-full h-full" />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                  <span className="text-white text-sm font-medium">Classic</span>
                </div>
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="relative aspect-[4/5] rounded-sm overflow-hidden shadow-lg">
                <img
                  src="/salted-caramel-tiramisu-dessert-jar-with-caramel-d.jpg"
                  alt="Salted Caramel Tiramisu"
                  className="object-cover w-full h-full"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                  <span className="text-white text-sm font-medium">Salted Caramel</span>
                </div>
              </div>
              <div className="relative aspect-[4/5] rounded-sm overflow-hidden shadow-lg">
                <img
                  src="/filter-coffee-tiramisu-dessert-indian-style.jpg"
                  alt="Filter Kaapi Tiramisu"
                  className="object-cover w-full h-full"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                  <span className="text-white text-sm font-medium">Filter Kaapi</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
