"use client"

import { useState } from "react"
import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Star, ShoppingCart, ArrowLeft, Heart, Share2 } from "lucide-react"
import { phones } from "@/lib/dummy-data"
import { useCart } from "@/lib/cart-context"

interface PhonePageProps {
  params: {
    id: string
  }
}

export default function PhonePage({ params }: PhonePageProps) {
  const phone = phones.find((p) => p.id === params.id)
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedColor, setSelectedColor] = useState(0)
  const { state, dispatch } = useCart()

  if (!phone) {
    notFound()
  }

  const handleAddToCart = () => {
    dispatch({
      type: "ADD_ITEM",
      payload: {
        phone,
        selectedColor: phone.colors[selectedColor],
      },
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <Header cartItemsCount={state.itemCount} />

      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-6">
          <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" />
            Back to phones
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square overflow-hidden rounded-lg border">
              <Image
                src={phone.images[selectedImage] || "/placeholder.svg"}
                alt={phone.name}
                width={600}
                height={600}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex gap-2 overflow-x-auto">
              {phone.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`flex-shrink-0 aspect-square w-20 h-20 rounded-lg border-2 overflow-hidden ${
                    selectedImage === index ? "border-primary" : "border-border"
                  }`}
                >
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={`${phone.name} view ${index + 1}`}
                    width={80}
                    height={80}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <Badge variant="secondary">{phone.brand}</Badge>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm">
                    <Heart className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <h1 className="text-3xl font-bold mb-2">{phone.name}</h1>

              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{phone.rating}</span>
                  <span className="text-muted-foreground">({phone.reviews} reviews)</span>
                </div>

                {phone.inStock ? (
                  <Badge className="bg-green-100 text-green-800">In Stock</Badge>
                ) : (
                  <Badge variant="destructive">Out of Stock</Badge>
                )}
              </div>
            </div>

            {/* Price */}
            <div className="flex items-center gap-4">
              <span className="text-4xl font-bold">${phone.price}</span>
              {phone.originalPrice && (
                <span className="text-2xl text-muted-foreground line-through">${phone.originalPrice}</span>
              )}
              {phone.originalPrice && (
                <Badge className="bg-destructive text-destructive-foreground">
                  Save ${phone.originalPrice - phone.price}
                </Badge>
              )}
            </div>

            {/* Description */}
            <p className="text-lg text-muted-foreground">{phone.description}</p>

            {/* Colors */}
            <div>
              <h3 className="font-semibold mb-3">Available Colors</h3>
              <div className="flex gap-2">
                {phone.colors.map((color, index) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(index)}
                    className={`px-4 py-2 rounded-lg border text-sm ${
                      selectedColor === index
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border hover:border-primary"
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Add to Cart */}
            <div className="flex gap-4">
              <Button size="lg" onClick={handleAddToCart} disabled={!phone.inStock} className="flex-1 gap-2">
                <ShoppingCart className="h-5 w-5" />
                Add to Cart
              </Button>
              <Button size="lg" variant="outline" disabled={!phone.inStock}>
                Buy Now
              </Button>
            </div>

            {/* Specifications */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-4">Specifications</h3>
                <div className="space-y-3">
                  {Object.entries(phone.specs).map(([key, value]) => (
                    <div key={key}>
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground capitalize">
                          {key.replace(/([A-Z])/g, " $1").trim()}
                        </span>
                        <span className="font-medium">{value}</span>
                      </div>
                      <Separator className="mt-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
