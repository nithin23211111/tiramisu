export interface MenuItem {
  id: string
  name: string
  category: "sponge" | "ladyfinger"
  description: string
  prices: {
    "300ml": number
    "350ml": number
    "500ml": number
  }
  isEggless?: boolean
  images: string[]
}

export const menuItems: MenuItem[] = [
  {
    id: "classic-egg",
    name: "Classic Tiramisu",
    category: "sponge",
    description:
      "Traditional Italian tiramisu with rich mascarpone cream, espresso-soaked sponge, and a dusting of cocoa",
    prices: { "300ml": 250, "350ml": 300, "500ml": 420 },
    images: [
      "/classic-tiramisu-dessert-in-glass-jar-with-cocoa-d.jpg",
      "/tiramisu-layers-closeup-espresso-sponge-mascarpone.jpg",
      "/homemade-tiramisu-dessert-top-view.jpg"
    ],
  },

  {
    id: "classic-eggless",
    name: "Classic Tiramisu (Eggless)",
    category: "sponge",
    description: "All the classic flavors without eggs - perfect for vegetarians",
    prices: { "300ml": 250, "350ml": 300, "500ml": 420 },
    isEggless: true,
    images: [
      "/eggless-tiramisu-in-jar-vegetarian-dessert.jpg",
      "/creamy-tiramisu-without-eggs-layers.jpg",
      "/vegetarian-tiramisu-dessert-cocoa-powder.jpg"
    ],
  },

  {
    id: "filter-kaapi-sponge",
    name: "Filter Kaapi Tiramisu",
    category: "sponge",
    description: "A South Indian twist with aromatic filter coffee replacing traditional espresso",
    prices: { "300ml": 270, "350ml": 320, "500ml": 450 },
    images: [
      "/filter-coffee-tiramisu-south-indian-dessert.jpg",
      "/kaapi-tiramisu-layers-indian-coffee-dessert.jpg",
      "/filter-kaapi-mascarpone-dessert-jar.jpg"
    ],
  },

  {
    id: "salted-caramel-sponge",
    name: "Salted Caramel Tiramisu",
    category: "sponge",
    description: "Indulgent layers of salted caramel swirled through creamy mascarpone",
    prices: { "300ml": 280, "350ml": 330, "500ml": 470 },
    images: [
      "/salted-caramel-tiramisu-customer-photo.jpg",
      "/salted-caramel-tiramisu-dessert-jar-with-caramel-d.jpg",
      "/salted-caramel-mascarpone-dessert-jar.jpg"
    ],
  },

  {
    id: "classic-egg-ladyfinger",
    name: "Classic Tiramisu",
    category: "ladyfinger",
    description: "Authentic Italian recipe with delicate ladyfinger biscuits soaked in espresso",
    prices: { "300ml": 280, "350ml": 330, "500ml": 470 },
    images: [
      "/ladyfinger-tiramisu-authentic-italian-dessert.jpg",
      "/savoiardi-tiramisu-espresso-soaked-layers.jpg",
      "/classic-italian-tiramisu-ladyfingers-cocoa.jpg"
    ],
  },

  {
    id: "classic-eggless-ladyfinger",
    name: "Classic Tiramisu (Eggless)",
    category: "ladyfinger",
    description: "Traditional ladyfinger base with eggless mascarpone cream",
    prices: { "300ml": 280, "350ml": 330, "500ml": 470 },
    isEggless: true,
    images: [
      "/placeholder-user.jpg",
      "/placeholder-logo.png",
      "/placeholder.jpg"
    ],
  },

  {
    id: "filter-kaapi-ladyfinger",
    name: "Filter Kaapi Tiramisu",
    category: "ladyfinger",
    description: "Premium ladyfinger biscuits infused with authentic South Indian filter coffee",
    prices: { "300ml": 300, "350ml": 350, "500ml": 500 },
    images: [
      "/filter-coffee-tiramisu-review-image.jpg",
      "/kaapi-tiramisu-layers-indian-coffee-dessert.jpg",
      "/filter-kaapi-mascarpone-dessert-jar.jpg"
    ],
  },

  {
    id: "salted-caramel-ladyfinger",
    name: "Salted Caramel Tiramisu",
    category: "ladyfinger",
    description: "Buttery ladyfingers paired with house-made salted caramel cream",
    prices: { "300ml": 310, "350ml": 360, "500ml": 520 },
    images: [
      "/salted-caramel-tiramisu-customer-photo.jpg",
      "/salted-caramel-tiramisu-dessert-jar-with-caramel-d.jpg",
      "/salted-caramel-mascarpone-dessert-jar.jpg"
    ],
  },
]

export const sizeOptions = ["300ml", "350ml", "500ml"] as const
export type Size = (typeof sizeOptions)[number]
