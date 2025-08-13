import { Header } from "@/components/shared/header"
import { CartItems } from "@/components/shared/cart-items"
import { CartSummary } from "@/components/shared/cart-summary"
import { Breadcrumb } from "@/components/shared/breadcrumb"

export default function CartPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Shopping Cart", href: "#" },
          ]}
        />

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <CartItems />
          </div>

          {/* Cart Summary */}
          <div className="lg:col-span-1">
            <CartSummary />
          </div>
        </div>
      </div>
    </main>
  )
}
