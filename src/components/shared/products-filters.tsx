"use client"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"

interface ProductsFiltersProps {
  selectedCategories: string[]
  setSelectedCategories: (categories: string[]) => void
  selectedBrands: string[]
  setSelectedBrands: (brands: string[]) => void
  priceRange: number[]
  setPriceRange: (range: number[]) => void
  inStockOnly: boolean
  setInStockOnly: (inStock: boolean) => void
  onSaleOnly: boolean
  setOnSaleOnly: (onSale: boolean) => void
  onClearFilters: () => void
}

export function ProductsFilters({
  selectedCategories,
  setSelectedCategories,
  selectedBrands,
  setSelectedBrands,
  priceRange,
  setPriceRange,
  inStockOnly,
  setInStockOnly,
  onSaleOnly,
  setOnSaleOnly,
  onClearFilters,
}: ProductsFiltersProps) {
  const categories = [
    { id: "Seeds", label: "Seeds", count: 45 },
    { id: "Plants", label: "Plants", count: 32 },
    { id: "Fertilizers", label: "Fertilizers", count: 28 },
    { id: "Tools", label: "Tools", count: 19 },
    { id: "Pesticides", label: "Pesticides", count: 15 },
  ]

  const brands = [
    { id: "Organic Plus", label: "Organic Plus" },
    { id: "Green Grow", label: "Green Grow" },
    { id: "Farm Fresh", label: "Farm Fresh" },
    { id: "Nature Care", label: "Nature Care" },
  ]

  const handleCategoryChange = (categoryId: string, checked: boolean) => {
    if (checked) {
      setSelectedCategories([...selectedCategories, categoryId])
    } else {
      setSelectedCategories(selectedCategories.filter((id) => id !== categoryId))
    }
  }

  const handleBrandChange = (brandId: string, checked: boolean) => {
    if (checked) {
      setSelectedBrands([...selectedBrands, brandId])
    } else {
      setSelectedBrands(selectedBrands.filter((id) => id !== brandId))
    }
  }

  return (
    <div className="bg-white rounded-lg p-6 space-y-6 h-fit sticky top-24">
      <div>
        <h3 className="font-serif font-bold text-lg text-gray-900 mb-4">Filters</h3>
        <Button variant="outline" size="sm" className="w-full bg-transparent" onClick={onClearFilters}>
          Clear All
        </Button>
      </div>

      {/* Categories */}
      <div>
        <h4 className="font-semibold text-gray-900 mb-3">Categories</h4>
        <div className="space-y-3">
          {categories.map((category) => (
            <div key={category.id} className="flex items-center space-x-2">
              <Checkbox
                id={category.id}
                checked={selectedCategories.includes(category.id)}
                onCheckedChange={(checked) => handleCategoryChange(category.id, checked as boolean)}
              />
              <label htmlFor={category.id} className="text-sm text-gray-700 cursor-pointer flex-1">
                {category.label}
              </label>
              <span className="text-xs text-gray-500">({category.count})</span>
            </div>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h4 className="font-semibold text-gray-900 mb-3">Price Range</h4>
        <div className="space-y-4">
          <Slider value={priceRange} onValueChange={setPriceRange} max={200} step={5} className="w-full" />
          <div className="flex items-center justify-between text-sm text-gray-600">
            <span>${priceRange[0]}</span>
            <span>${priceRange[1]}</span>
          </div>
        </div>
      </div>

      {/* Brands */}
      <div>
        <h4 className="font-semibold text-gray-900 mb-3">Brands</h4>
        <div className="space-y-3">
          {brands.map((brand) => (
            <div key={brand.id} className="flex items-center space-x-2">
              <Checkbox
                id={brand.id}
                checked={selectedBrands.includes(brand.id)}
                onCheckedChange={(checked) => handleBrandChange(brand.id, checked as boolean)}
              />
              <label htmlFor={brand.id} className="text-sm text-gray-700 cursor-pointer">
                {brand.label}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Availability */}
      <div>
        <h4 className="font-semibold text-gray-900 mb-3">Availability</h4>
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="in-stock"
              checked={inStockOnly}
              onCheckedChange={(checked) => setInStockOnly(checked as boolean)}
            />
            <label htmlFor="in-stock" className="text-sm text-gray-700 cursor-pointer">
              In Stock
            </label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="on-sale"
              checked={onSaleOnly}
              onCheckedChange={(checked) => setOnSaleOnly(checked as boolean)}
            />
            <label htmlFor="on-sale" className="text-sm text-gray-700 cursor-pointer">
              On Sale
            </label>
          </div>
        </div>
      </div>
    </div>
  )
}
