"use client"

import { useState, useMemo } from "react"
import { Header } from "@/components/header"
import { PhoneCard } from "@/components/phone-card"
import { Filters } from "@/components/filters"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { phones, type Phone } from "@/lib/dummy-data"
import { useCart } from "@/lib/cart-context"
import { Filter, Grid, List } from "lucide-react"
import { Product } from "@/types/index.types"
import axios from "axios"

export default function HomePage() {
  const { state, dispatch } = useCart()
  const [showFilters, setShowFilters] = useState(false)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [filters, setFilters] = useState({
    brands: [] as string[],
    priceRange: [0, 1500] as [number, number],
    inStockOnly: false,
  })

  const filteredPhones = useMemo(() => {
    return phones.filter((phone) => {
      // Brand filter
      if (filters.brands.length > 0 && !filters.brands.includes(phone.brand)) {
        return false
      }

      // Price filter
      if (phone.price < filters.priceRange[0] || phone.price > filters.priceRange[1]) {
        return false
      }

      // Stock filter
      if (filters.inStockOnly && !phone.inStock) {
        return false
      }

      return true
    })
  }, [filters])

  const handleAddToCart = (phone: Phone) => {
    dispatch({
      type: "ADD_ITEM",
      payload: {
        phone,
        selectedColor: phone.colors[0], // Default to first color
      },
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <Header cartItemsCount={state.itemCount} />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary/10 to-primary/5 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-balance">Find Your Perfect Phone</h1>
          <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto">
            Discover the latest smartphones from top brands with competitive prices and fast shipping.
          </p>
          <Button size="lg" className="text-lg px-8">
            Shop Now
          </Button>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className={`lg:w-64 ${showFilters ? "block" : "hidden lg:block"}`}>
            <Filters onFiltersChange={setFilters} />
          </aside>

          {/* Products Section */}
          <main className="flex-1">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <Button variant="outline" size="sm" onClick={() => setShowFilters(!showFilters)} className="lg:hidden">
                  <Filter className="h-4 w-4 mr-2" />
                  Filters
                </Button>

                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">{filteredPhones.length} products found</span>
                  {(filters.brands.length > 0 ||
                    filters.inStockOnly ||
                    filters.priceRange[0] > 0 ||
                    filters.priceRange[1] < 1500) && <Badge variant="secondary">Filtered</Badge>}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant={viewMode === "grid" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Products Grid */}
            <div
              className={`grid gap-6 ${
                viewMode === "grid" ? "grid-cols-1 md:grid-cols-2 xl:grid-cols-3" : "grid-cols-1"
              }`}
            >
              {filteredPhones.map((phone) => (
                <PhoneCard key={phone.id} phone={phone} onAddToCart={handleAddToCart} />
              ))}
            </div>

            {filteredPhones.length === 0 && (
              <div className="text-center py-12">
                <p className="text-lg text-muted-foreground mb-4">No phones found matching your criteria</p>
                <Button
                  variant="outline"
                  onClick={() =>
                    setFilters({
                      brands: [],
                      priceRange: [0, 1500],
                      inStockOnly: false,
                    })
                  }
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}
