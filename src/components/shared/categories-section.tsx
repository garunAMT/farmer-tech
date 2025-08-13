import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Leaf, Sprout, Beaker, TreePine, Flower, Wheat } from "lucide-react"

const categories = [
  {
    id: "seeds",
    name: "Seeds",
    description: "Premium quality seeds for all your planting needs",
    icon: Sprout,
    href: "/products?category=seeds",
    image: "https://plus.unsplash.com/premium_photo-1675864663002-c330710c6ba0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGxhbnR8ZW58MHx8MHx8fDA%3D",
  },
  {
    id: "indoor-plants",
    name: "Indoor Plants",
    description: "Beautiful plants to brighten up your indoor spaces",
    icon: Leaf,
    href: "/products?category=indoor-plants",
    image: "https://plus.unsplash.com/premium_photo-1675864663002-c330710c6ba0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGxhbnR8ZW58MHx8MHx8fDA%3D",
  },
  {
    id: "fertilizers",
    name: "Fertilizers",
    description: "Organic and chemical fertilizers for healthy growth",
    icon: Beaker,
    href: "/products?category=fertilizers",
    image: "https://plus.unsplash.com/premium_photo-1675864663002-c330710c6ba0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGxhbnR8ZW58MHx8MHx8fDA%3D",
  },
  {
    id: "outdoor-plants",
    name: "Outdoor Plants",
    description: "Hardy plants perfect for your garden and landscape",
    icon: TreePine,
    href: "/products?category=outdoor-plants",
    image: "https://plus.unsplash.com/premium_photo-1675864663002-c330710c6ba0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGxhbnR8ZW58MHx8MHx8fDA%3D",
  },
  {
    id: "flowers",
    name: "Flowers",
    description: "Colorful flowering plants and flower seeds",
    icon: Flower,
    href: "/products?category=flowers",
    image: "https://plus.unsplash.com/premium_photo-1675864663002-c330710c6ba0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGxhbnR8ZW58MHx8MHx8fDA%3D",
  },
  {
    id: "crops",
    name: "Crops",
    description: "Agricultural crops and farming essentials",
    icon: Wheat,
    href: "/products?category=crops",
    image: "https://plus.unsplash.com/premium_photo-1675864663002-c330710c6ba0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGxhbnR8ZW58MHx8MHx8fDA%3D",
  },
]

export function CategoriesSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-serif font-black text-3xl text-gray-900 mb-4">Shop by Category</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our wide range of agricultural products designed to help your plants thrive
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {categories.map((category) => {
            const IconComponent = category.icon
            return (
              <Link key={category.id} href={category.href}>
                <Card className="group hover:shadow-lg transition-all duration-300 border-0 shadow-md rounded-2xl overflow-hidden">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={category.image || "/placeholder.svg"}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-full p-3">
                      <IconComponent className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <CardContent className="pb-6">
                    <h3 className="font-serif font-bold text-xl text-gray-900 mb-2 group-hover:text-primary transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{category.description}</p>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
