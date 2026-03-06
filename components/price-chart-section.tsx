import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { menuItems } from "@/lib/menu-data"
import { Leaf } from "lucide-react"

export function PriceChartSection() {
  const spongeItems = menuItems.filter((item) => item.category === "sponge")
  const ladyfingerItems = menuItems.filter((item) => item.category === "ladyfinger")

  return (
    <section id="prices" className="py-16 md:py-24 bg-card">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="inline-block text-sm uppercase tracking-widest text-primary font-medium mb-4">Pricing</span>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground">Price Chart</h2>
        </div>

        <div className="space-y-10">
          {/* Sponge-Based Table */}
          <div>
            <h3 className="font-serif text-xl text-foreground mb-4 text-center">Sponge-Based Tiramisu</h3>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="min-w-[200px]">Flavour</TableHead>
                    <TableHead className="text-center">300ml</TableHead>
                    <TableHead className="text-center">350ml</TableHead>
                    <TableHead className="text-center">500ml</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {spongeItems.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">
                        <span className="flex items-center gap-2">
                          {item.name}
                          {item.isEggless && (
                            <Badge variant="secondary" className="text-xs">
                              <Leaf className="h-3 w-3 mr-1" />
                              Eggless
                            </Badge>
                          )}
                        </span>
                      </TableCell>
                      <TableCell className="text-center">₹{item.prices["300ml"]}</TableCell>
                      <TableCell className="text-center">₹{item.prices["350ml"]}</TableCell>
                      <TableCell className="text-center">₹{item.prices["500ml"]}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>

          {/* Ladyfinger-Based Table */}
          <div>
            <h3 className="font-serif text-xl text-foreground mb-4 text-center">Ladyfinger-Based Tiramisu</h3>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="min-w-[200px]">Flavour</TableHead>
                    <TableHead className="text-center">300ml</TableHead>
                    <TableHead className="text-center">350ml</TableHead>
                    <TableHead className="text-center">500ml</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {ladyfingerItems.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">
                        <span className="flex items-center gap-2">
                          {item.name}
                          {item.isEggless && (
                            <Badge variant="secondary" className="text-xs">
                              <Leaf className="h-3 w-3 mr-1" />
                              Eggless
                            </Badge>
                          )}
                        </span>
                      </TableCell>
                      <TableCell className="text-center">₹{item.prices["300ml"]}</TableCell>
                      <TableCell className="text-center">₹{item.prices["350ml"]}</TableCell>
                      <TableCell className="text-center">₹{item.prices["500ml"]}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
