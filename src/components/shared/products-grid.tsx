"use client"

import { useState, useMemo } from "react"
import { ProductCard } from "@/components/shared/product-card"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { ChevronDown } from "lucide-react"

const products = [
  {
    id: 1,
    name: "Organic Tomato Seeds",
    category: "Seeds",
    brand: "Organic Plus",
    price: 12.99,
    originalPrice: 15.99,
    image: "https://plus.unsplash.com/premium_photo-1675864663002-c330710c6ba0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGxhbnR8ZW58MHx8MHx8fDA%3D",
    rating: 4.8,
    reviews: 124,
    inStock: true,
    isOnSale: true,
  },
  {
    id: 2,
    name: "Premium Rose Plant",
    category: "Plants",
    brand: "Green Grow",
    price: 24.99,
    image: "https://plus.unsplash.com/premium_photo-1675864663002-c330710c6ba0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGxhbnR8ZW58MHx8MHx8fDA%3D",
    rating: 4.6,
    reviews: 89,
    inStock: true,
    isOnSale: false,
  },
  {
    id: 3,
    name: "Organic Fertilizer 5kg",
    category: "Fertilizers",
    brand: "Nature Care",
    price: 18.99,
    image: "https://plus.unsplash.com/premium_photo-1675864663002-c330710c6ba0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGxhbnR8ZW58MHx8MHx8fDA%3D",
    rating: 4.7,
    reviews: 156,
    inStock: true,
    isOnSale: false,
  },
  {
    id: 4,
    name: "Sunflower Seeds Pack",
    category: "Seeds",
    brand: "Farm Fresh",
    price: 8.99,
    originalPrice: 11.99,
    image: "https://plus.unsplash.com/premium_photo-1675864663002-c330710c6ba0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGxhbnR8ZW58MHx8MHx8fDA%3D",
    rating: 4.9,
    reviews: 203,
    inStock: true,
    isOnSale: true,
  },
  {
    id: 5,
    name: "Lavender Plant",
    category: "Plants",
    brand: "Green Grow",
    price: 16.99,
    image: "https://plus.unsplash.com/premium_photo-1675864663002-c330710c6ba0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGxhbnR8ZW58MHx8MHx8fDA%3D",
    rating: 4.5,
    reviews: 67,
    inStock: false,
    isOnSale: false,
  },
  {
    id: 6,
    name: "Liquid Plant Food",
    category: "Fertilizers",
    brand: "Nature Care",
    price: 14.99,
    image: "https://plus.unsplash.com/premium_photo-1675864663002-c330710c6ba0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGxhbnR8ZW58MHx8MHx8fDA%3D",
    rating: 4.4,
    reviews: 91,
    inStock: true,
    isOnSale: false,
  },
  {
    id: 7,
    name: "Herb Garden Kit",
    category: "Seeds",
    brand: "Organic Plus",
    price: 29.99,
    originalPrice: 34.99,
    image: "https://plus.unsplash.com/premium_photo-1675864663002-c330710c6ba0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGxhbnR8ZW58MHx8MHx8fDA%3D",
    rating: 4.8,
    reviews: 178,
    inStock: true,
    isOnSale: true,
  },
  {
    id: 8,
    name: "Monstera Plant",
    category: "Plants",
    brand: "Green Grow",
    price: 32.99,
    image: "https://plus.unsplash.com/premium_photo-1675864663002-c330710c6ba0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGxhbnR8ZW58MHx8MHx8fDA%3D",
    rating: 4.7,
    reviews: 145,
    inStock: true,
    isOnSale: false,
  },
  {
    id: 9,
    name: "Compost Starter",
    category: "Fertilizers",
    brand: "Farm Fresh",
    price: 22.99,
    image: "https://plus.unsplash.com/premium_photo-1675864663002-c330710c6ba0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGxhbnR8ZW58MHx8MHx8fDA%3D",
    rating: 4.6,
    reviews: 112,
    inStock: true,
    isOnSale: false,
  },
  {
    id: 10,
    name: "Carrot Seeds",
    category: "Seeds",
    brand: "Organic Plus",
    price: 6.99,
    image: "https://plus.unsplash.com/premium_photo-1675864663002-c330710c6ba0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGxhbnR8ZW58MHx8MHx8fDA%3D",
    rating: 4.5,
    reviews: 89,
    inStock: true,
    isOnSale: false,
  },
  {
    id: 11,
    name: "Snake Plant",
    category: "Plants",
    brand: "Nature Care",
    price: 19.99,
    originalPrice: 24.99,
    image: "https://plus.unsplash.com/premium_photo-1675864663002-c330710c6ba0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGxhbnR8ZW58MHx8MHx8fDA%3D",
    rating: 4.8,
    reviews: 156,
    inStock: true,
    isOnSale: true,
  },
  {
    id: 12,
    name: "Bone Meal Fertilizer",
    category: "Fertilizers",
    brand: "Farm Fresh",
    price: 16.99,
    image: "https://plus.unsplash.com/premium_photo-1675864663002-c330710c6ba0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGxhbnR8ZW58MHx8MHx8fDA%3D",
    rating: 4.3,
    reviews: 78,
    inStock: true,
    isOnSale: false,
  },
  {
    id: 13,
    name: "Lettuce Seeds Mix",
    category: "Seeds",
    brand: "Green Grow",
    price: 9.99,
    image: "https://plus.unsplash.com/premium_photo-1675864663002-c330710c6ba0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGxhbnR8ZW58MHx8MHx8fDA%3D",
    rating: 4.6,
    reviews: 134,
    inStock: true,
    isOnSale: false,
  },
  {
    id: 14,
    name: "Fiddle Leaf Fig",
    category: "Plants",
    brand: "Nature Care",
    price: 45.99,
    image: "https://plus.unsplash.com/premium_photo-1675864663002-c330710c6ba0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGxhbnR8ZW58MHx8MHx8fDA%3D",
    rating: 4.4,
    reviews: 92,
    inStock: false,
    isOnSale: false,
  },
  {
    id: 15,
    name: "All-Purpose Plant Food",
    category: "Fertilizers",
    brand: "Organic Plus",
    price: 12.99,
    originalPrice: 16.99,
    image: "https://plus.unsplash.com/premium_photo-1675864663002-c330710c6ba0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGxhbnR8ZW58MHx8MHx8fDA%3D",
    rating: 4.7,
    reviews: 201,
    inStock: true,
    isOnSale: true,
  },
  {
    id: 16,
    name: "Pepper Seeds Variety",
    category: "Seeds",
    brand: "Farm Fresh",
    price: 11.99,
    image: "https://plus.unsplash.com/premium_photo-1675864663002-c330710c6ba0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGxhbnR8ZW58MHx8MHx8fDA%3D",
    rating: 4.5,
    reviews: 87,
    inStock: true,
    isOnSale: false,
  },
  {
    id: 17,
    name: "Peace Lily Plant",
    category: "Plants",
    brand: "Green Grow",
    price: 21.99,
    image: "https://plus.unsplash.com/premium_photo-1675864663002-c330710c6ba0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGxhbnR8ZW58MHx8MHx8fDA%3D",
    rating: 4.6,
    reviews: 103,
    inStock: true,
    isOnSale: false,
  },
  {
    id: 18,
    name: "Worm Castings",
    category: "Fertilizers",
    brand: "Nature Care",
    price: 19.99,
    image: "https://plus.unsplash.com/premium_photo-1675864663002-c330710c6ba0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGxhbnR8ZW58MHx8MHx8fDA%3D",
    rating: 4.8,
    reviews: 167,
    inStock: true,
    isOnSale: false,
  },
]

interface ProductsGridProps {
  searchQuery: string
  selectedCategories: string[]
  selectedBrands: string[]
  priceRange: number[]
  inStockOnly: boolean
  onSaleOnly: boolean
  sortBy: string
  setSortBy: (sortBy: string) => void
}

const PRODUCTS_PER_PAGE = 15

export function ProductsGrid({
  searchQuery,
  selectedCategories,
  selectedBrands,
  priceRange,
  inStockOnly,
  onSaleOnly,
  sortBy,
  setSortBy,
}: ProductsGridProps) {
  const [currentPage, setCurrentPage] = useState(1)

  const filteredAndSortedProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      // Search filter
      if (searchQuery && !product.name.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false
      }

      // Category filter
      if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) {
        return false
      }

      // Brand filter
      if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand)) {
        return false
      }

      // Price range filter
      if (product.price < priceRange[0] || product.price > priceRange[1]) {
        return false
      }

      // In stock filter
      if (inStockOnly && !product.inStock) {
        return false
      }

      // On sale filter
      if (onSaleOnly && !product.isOnSale) {
        return false
      }

      return true
    })

    // Sort products
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        filtered.sort((a, b) => b.price - a.price)
        break
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating)
        break
      case "newest":
        filtered.sort((a, b) => b.id - a.id)
        break
      default:
        // Featured - keep original order
        break
    }

    return filtered
  }, [searchQuery, selectedCategories, selectedBrands, priceRange, inStockOnly, onSaleOnly, sortBy])

  const totalPages = Math.ceil(filteredAndSortedProducts.length / PRODUCTS_PER_PAGE)
  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE
  const endIndex = startIndex + PRODUCTS_PER_PAGE
  const currentProducts = filteredAndSortedProducts.slice(startIndex, endIndex)

  // Reset to first page when filters change
  useMemo(() => {
    setCurrentPage(1)
  }, [searchQuery, selectedCategories, selectedBrands, priceRange, inStockOnly, onSaleOnly])

  const sortOptions = [
    { value: "featured", label: "Featured" },
    { value: "price-low", label: "Price: Low to High" },
    { value: "price-high", label: "Price: High to Low" },
    { value: "rating", label: "Customer Rating" },
    { value: "newest", label: "Newest First" },
  ]

  const getSortLabel = (value: string) => {
    return sortOptions.find((option) => option.value === value)?.label || "Featured"
  }

  return (
    <div className="space-y-6">
      {/* Results Header */}
      <div className="flex items-center justify-between">
        <p className="text-gray-600">
          Showing{" "}
          <span className="font-semibold">
            {startIndex + 1}-{Math.min(endIndex, filteredAndSortedProducts.length)}
          </span>{" "}
          of <span className="font-semibold">{filteredAndSortedProducts.length}</span> products
        </p>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="min-w-[180px] justify-between bg-transparent">
              Sort by: {getSortLabel(sortBy)}
              <ChevronDown className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="min-w-[180px]">
            {sortOptions.map((option) => (
              <DropdownMenuItem
                key={option.value}
                onClick={() => setSortBy(option.value)}
                className={sortBy === option.value ? "bg-primary/10" : ""}
              >
                {option.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {currentProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center items-center space-x-2 pt-8">
          <Button
            variant="outline"
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            Previous
          </Button>

          <div className="flex space-x-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <Button
                key={page}
                variant={currentPage === page ? "default" : "outline"}
                size="sm"
                onClick={() => setCurrentPage(page)}
                className="w-10"
              >
                {page}
              </Button>
            ))}
          </div>

          <Button
            variant="outline"
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            Next
          </Button>
        </div>
      )}

      {/* No results message */}
      {filteredAndSortedProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
          <p className="text-gray-400 text-sm mt-2">Try adjusting your filters or search terms.</p>
        </div>
      )}
    </div>
  )
}
