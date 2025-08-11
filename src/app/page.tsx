import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function HomePage() {
  return (
      <main className="px-6 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <div className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium">
                Organic Plants
              </div>

              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                <span className="text-green-500">Plants</span> make life
                <br />
                better
              </h1>

              <p className="text-gray-600 text-lg max-w-md">
                There are many variations of passages of lorem ipsum available but the majority have suffered
                alteration.
              </p>

              <div className="flex items-center gap-4">
                <Button className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-lg">Explore Now</Button>
                <button className="text-green-500 font-medium hover:underline">Learn More</button>
              </div>
            </div>

            {/* Right Content - Hero Image and Product Card */}
            <div className="relative">
              <div className="relative bg-gradient-to-br from-green-100 to-amber-100 rounded-3xl p-8 h-96">
                <img
                  src="/placeholder-xjjld.png"
                  alt="Succulent plant"
                  className="absolute right-8 top-8 w-64 h-64 object-contain"
                />
              </div>

              {/* Floating Product Card */}
              <Card className="absolute -bottom-6 -left-6 bg-white shadow-lg border-0 w-64">
                <CardContent className="p-4">
                  <p className="text-sm text-gray-500 mb-1">Top Products</p>
                  <h3 className="font-semibold text-gray-900 mb-2">Cast Iron Plant</h3>
                  <p className="text-green-500 font-bold text-lg">Price $150</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
  )
}
