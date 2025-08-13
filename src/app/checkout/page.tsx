import { Header } from "@/components/shared/header"
import { CheckoutForm } from "@/components/shared/checkout-form"
import { CheckoutSummary } from "@/components/shared/checkout-summary"
import { Breadcrumb } from "@/components/shared/breadcrumb"

export default function CheckoutPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Cart", href: "/cart" },
            { label: "Checkout", href: "#" },
          ]}
        />

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <CheckoutForm />
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <CheckoutSummary />
          </div>
        </div>
      </div>
    </main>
  )
}
