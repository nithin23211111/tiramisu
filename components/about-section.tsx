export function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 bg-card">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="aspect-square rounded-sm overflow-hidden shadow-xl">
              <img src="/cozy-home-bakery-kitchen-making-tiramisu.jpg" alt="Our Kitchen" className="object-cover w-full h-full" />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-sm shadow-lg max-w-[200px]">
              <p className="font-serif text-3xl">100%</p>
              <p className="text-sm opacity-90">Homemade with Love</p>
            </div>
          </div>

          <div className="space-y-6">
            <span className="inline-block text-sm uppercase tracking-widest text-primary font-medium">My Story</span>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground text-balance">
               How It All Started🌟
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
              I never planned to become a baker; I simply loved experimenting with flavours and found peace in the kitchen. Even when things went wrong, the joy of creating always stayed with me.
              </p>
              <p>
              I baked for the love of it and shared everything with friends and neighbours. A friend once suggested I sell my bakes, but I doubted myself,until a small push made me try.

              </p>
              <p>
              My first batch got 53 orders, and that’s when I believed. Almost a year later, I found “Dilettare,” meaning to take delight and that joy became my brand, Diltterare 🤍🍰
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
