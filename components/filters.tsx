"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import { brands } from "@/lib/dummy-data"

interface FiltersProps {
  onFiltersChange: (filters: {
    brands: string[]
    priceRange: [number, number]
    inStockOnly: boolean
  }) => void
}

export function Filters({ onFiltersChange }: FiltersProps) {
  const [selectedBrands, setSelectedBrands] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1500])
  const [inStockOnly, setInStockOnly] = useState(false)

  const handleBrandChange = (brand: string, checked: boolean) => {
    const newBrands = checked ? [...selectedBrands, brand] : selectedBrands.filter((b) => b !== brand)

    setSelectedBrands(newBrands)
    onFiltersChange({
      brands: newBrands,
      priceRange,
      inStockOnly,
    })
  }

  const handlePriceChange = (value: number[]) => {
    const newRange: [number, number] = [value[0], value[1]]
    setPriceRange(newRange)
    onFiltersChange({
      brands: selectedBrands,
      priceRange: newRange,
      inStockOnly,
    })
  }

  const handleStockChange = (checked: boolean) => {
    setInStockOnly(checked)
    onFiltersChange({
      brands: selectedBrands,
      priceRange,
      inStockOnly: checked,
    })
  }

  const clearFilters = () => {
    setSelectedBrands([])
    setPriceRange([0, 1500])
    setInStockOnly(false)
    onFiltersChange({
      brands: [],
      priceRange: [0, 1500],
      inStockOnly: false,
    })
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Filters</CardTitle>
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            Clear All
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Brand Filter */}
        <div>
          <h4 className="font-medium mb-3">Brand</h4>
          <div className="space-y-2">
            {brands.map((brand) => (
              <div key={brand} className="flex items-center space-x-2">
                <Checkbox
                  id={brand}
                  checked={selectedBrands.includes(brand)}
                  onCheckedChange={(checked) => handleBrandChange(brand, checked as boolean)}
                />
                <Label htmlFor={brand} className="text-sm font-normal">
                  {brand}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Price Range Filter */}
        <div>
          <h4 className="font-medium mb-3">Price Range</h4>
          <div className="px-2">
            <Slider
              value={priceRange}
              onValueChange={handlePriceChange}
              max={1500}
              min={0}
              step={50}
              className="mb-2"
            />
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>${priceRange[0]}</span>
              <span>${priceRange[1]}</span>
            </div>
          </div>
        </div>

        {/* Stock Filter */}
        <div>
          <div className="flex items-center space-x-2">
            <Checkbox id="inStock" checked={inStockOnly} onCheckedChange={handleStockChange} />
            <Label htmlFor="inStock" className="text-sm font-normal">
              In Stock Only
            </Label>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
