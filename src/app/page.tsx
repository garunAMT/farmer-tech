import { Header } from "@/components/shared/header"
import { HeroSection } from "@/components/shared/hero-section"
import { CategoriesSection } from "@/components/shared/categories-section"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <CategoriesSection />
    </main>
  )
}
