import { ProductCard } from "@/components/shared/product-card"

interface RelatedProductsProps {
  currentProductId: number
  category: string
}

// Sample related products
const relatedProducts = [
  {
    id: 2,
    name: "Premium Rose Plant",
    category: "Plants",
    price: 24.99,
    image: "/placeholder.svg?height=300&width=300",
    rating: 4.6,
    reviews: 89,
    inStock: true,
    isOnSale: false,
  },
  {
    id: 4,
    name: "Sunflower Seeds Pack",
    category: "Seeds",
    price: 8.99,
    originalPrice: 11.99,
    image: "/placeholder.svg?height=300&width=300",
    rating: 4.9,
    reviews: 203,
    inStock: true,
    isOnSale: true,
  },
  {
    id: 7,
    name: "Herb Garden Kit",
    category: "Seeds",
    price: 29.99,
    originalPrice: 34.99,
    image: "/placeholder.svg?height=300&width=300",
    rating: 4.8,
    reviews: 178,
    inStock: true,
    isOnSale: true,
  },
  {
    id: 3,
    name: "Organic Fertilizer 5kg",
    category: "Fertilizers",
    price: 18.99,
    image: "/placeholder.svg?height=300&width=300",
    rating: 4.7,
    reviews: 156,
    inStock: true,
    isOnSale: false,
  },
]

export function RelatedProducts({ currentProductId, category }: RelatedProductsProps) {
  // Filter out current product and show related ones
  const filteredProducts = relatedProducts.filter((product) => product.id !== currentProductId)

  return (
    <div className="bg-white rounded-lg shadow-sm p-8">
      <h2 className="font-serif font-bold text-2xl text-gray-900 mb-6">You Might Also Like</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
