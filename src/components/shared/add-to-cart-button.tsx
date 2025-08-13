"use client"

import { Button } from "@/components/ui/button"
import { ShoppingCart } from "lucide-react"
import { useCart } from "@/lib/cart-context"

interface Product {
  id: number
  name: string
  price: number
  image: string
  category: string
  inStock: boolean
}

interface AddToCartButtonProps {
  product: Product
  quantity?: number
  className?: string
}

export function AddToCartButton({ product, quantity = 1, className }: AddToCartButtonProps) {
  const { dispatch } = useCart()

  const handleAddToCart = () => {
    dispatch({
      type: "ADD_ITEM",
      payload: {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.category,
        quantity,
      },
    })
  }

  return (
    <Button
      className={`w-full bg-primary hover:bg-primary/90 ${className}`}
      disabled={!product.inStock}
      onClick={handleAddToCart}
    >
      <ShoppingCart className="h-4 w-4 mr-2" />
      {product.inStock ? "Add to Cart" : "Out of Stock"}
    </Button>
  )
}
