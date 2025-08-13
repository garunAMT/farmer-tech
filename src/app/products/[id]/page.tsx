import { Header } from "@/components/shared/header"
import { ProductDetails } from "@/components/shared/product-details"
import { ProductReviews } from "@/components/shared/product-reviews"
import { RelatedProducts } from "@/components/shared/related-products"
import { Breadcrumb } from "@/components/shared/breadcrumb"

// Sample product data - in a real app this would come from a database
const getProduct = (id: string) => {
  const products = {
    "1": {
      id: 1,
      name: "Organic Tomato Seeds",
      category: "Seeds",
      price: 12.99,
      originalPrice: 15.99,
      images: [
        "https://plus.unsplash.com/premium_photo-1675864663002-c330710c6ba0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGxhbnR8ZW58MHx8MHx8fDA%3D",
        "https://plus.unsplash.com/premium_photo-1675864663002-c330710c6ba0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGxhbnR8ZW58MHx8MHx8fDA%3D",
        "https://images.unsplash.com/photo-1584589167171-541ce45f1eea?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cGxhbnR8ZW58MHx8MHx8fDA%3D",
      ],
      rating: 4.8,
      reviews: 124,
      inStock: true,
      isOnSale: true,
      description:
        "Premium organic tomato seeds perfect for home gardens and commercial farming. These heirloom variety seeds produce large, flavorful tomatoes with excellent disease resistance.",
      features: [
        "100% organic and non-GMO",
        "High germination rate (95%+)",
        "Disease resistant variety",
        "Suitable for all climates",
        "Harvest in 75-80 days",
      ],
      specifications: {
        "Seed Count": "50 seeds per packet",
        "Planting Depth": "1/4 inch",
        Spacing: "24-36 inches apart",
        "Sun Requirements": "Full sun (6-8 hours)",
        "Soil Type": "Well-draining, fertile soil",
        "pH Level": "6.0-6.8",
      },
      brand: "Organic Plus",
      sku: "OP-TOM-001",
    },
  }
  return products[id as keyof typeof products]
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    return (
      <main className="min-h-screen">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="text-2xl font-bold text-gray-900">Product not found</h1>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Products", href: "/products" },
            { label: product.category, href: `/products?category=${product.category.toLowerCase()}` },
            { label: product.name, href: "#" },
          ]}
        />

        <ProductDetails product={product} />
        <ProductReviews productId={product.id} rating={product.rating} reviewCount={product.reviews} />
        <RelatedProducts currentProductId={product.id} category={product.category} />
      </div>
    </main>
  )
}
