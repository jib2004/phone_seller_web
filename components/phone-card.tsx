"use client"

import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, ShoppingCart } from "lucide-react"
import type { Phone } from "@/lib/dummy-data"
import { Product } from "@/types/index.types"

interface PhoneCardProps {
  phone: Phone
  onAddToCart?: (phone: Phone) => void
}

export function PhoneCard({ phone, onAddToCart }: PhoneCardProps) {
  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:shadow-lg">
      <div className="relative overflow-hidden">
        <Link href={`/phones/${phone.id}`}>
          <Image
            src={phone.image || "/placeholder.svg"}
            alt={phone.name}
            width={400}
            height={400}
            className="aspect-square object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </Link>
        {phone.originalPrice && (
          <Badge className="absolute top-2 left-2 bg-destructive text-destructive-foreground">Sale</Badge>
        )}
        {!phone.inStock && (
          <Badge variant="secondary" className="absolute top-2 right-2">
            Out of Stock
          </Badge>
        )}
      </div>

      <CardContent className="p-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">{phone.brand}</p>
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium">{phone.rating}</span>
              <span className="text-sm text-muted-foreground">({phone.reviews})</span>
            </div>
          </div>

          <Link href={`/phones/${phone.id}`}>
            <h3 className="font-semibold text-lg hover:text-primary transition-colors">{phone.name}</h3>
          </Link>

          <p className="text-sm text-muted-foreground line-clamp-2">{phone.description}</p>

          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold">${phone.price}</span>
              {phone.originalPrice && (
                <span className="text-lg text-muted-foreground line-through">${phone.originalPrice}</span>
              )}
            </div>

            <Button size="sm" onClick={() => onAddToCart?.(phone)} disabled={!phone.inStock} className="gap-2">
              <ShoppingCart className="h-4 w-4" />
              Add to Cart
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
