"use client"

import { ShoppingCart, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/lib/cart-context"
import type { Ram } from "@/lib/types"

interface RamCardProps {
  ram: Ram
}

export function RamCard({ ram }: RamCardProps) {
  const { items, addToCart, removeFromCart } = useCart()
  const isInCart = items.some((item) => item.ram_id === ram.id)

  return (
    <Card className="overflow-hidden group">
      <div className="relative aspect-square overflow-hidden bg-muted">
        {ram.image_url ? (
          <img
            src={ram.image_url}
            alt={ram.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full flex items-center justify-center text-muted-foreground">
            <span className="text-sm">No image available</span>
          </div>
        )}
        <Badge
          variant={ram.health_status === "Healthy" ? "default" : "secondary"}
          className="absolute top-3 right-3"
        >
          {ram.health_status}
        </Badge>
      </div>
      <CardContent className="p-4">
        <h3 className="font-serif text-lg font-semibold text-foreground mb-1">
          {ram.name}
        </h3>
        <p className="text-sm text-muted-foreground mb-2">{ram.breed}</p>
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
          <span>{ram.age_months} months old</span>
          <span>{ram.weight_kg} kg</span>
        </div>
        {ram.description && (
          <p className="text-sm text-muted-foreground line-clamp-2">
            {ram.description}
          </p>
        )}
      </CardContent>
      <CardFooter className="p-4 pt-0 flex items-center justify-between">
        <span className="text-xl font-bold text-primary">
          ₦{ram.price.toLocaleString()}
        </span>
        <Button
          variant={isInCart ? "secondary" : "default"}
          size="sm"
          onClick={() => (isInCart ? removeFromCart(ram.id) : addToCart(ram.id))}
        >
          {isInCart ? (
            <>
              <Check className="h-4 w-4 mr-2" />
              In Cart
            </>
          ) : (
            <>
              <ShoppingCart className="h-4 w-4 mr-2" />
              Add to Cart
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  )
}
