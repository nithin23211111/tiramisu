export function Footer() {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="font-serif text-2xl mb-2">Dilettare</h3>
            <p className="text-background/70 text-sm">Homemade Tiramisu, Crafted with Love.</p>
          </div>

        </div>

        <div className="border-t border-background/20 mt-8 pt-8 text-center">
          <p className="text-background/60 text-sm">
            &copy; {new Date().getFullYear()} Dilettare. Made by Vidhisha Kamble & Sania Patel
          </p>
        </div>
      </div>
    </footer>
  )
}
