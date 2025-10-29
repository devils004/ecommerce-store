"use client"

import Link from "next/link"
import { Star, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/hooks/use-cart"

interface Product {
  id: number
  name: string
  price: number
  image: string
  category: string
  rating: number
}

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart()

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
    })
  }

  return (
    <div className="group bg-card rounded-xl overflow-hidden border border-border hover:border-accent transition-all duration-300 hover:shadow-lg">
      {/* Image */}
      <Link href={`/product/${product.id}`}>
        <div className="relative overflow-hidden bg-secondary h-64">
          <img
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      </Link>

      {/* Content */}
      <div className="p-6 space-y-4">
        <div>
          <p className="text-sm text-muted-foreground mb-2">{product.category}</p>
          <Link href={`/product/${product.id}`}>
            <h3 className="font-semibold text-lg group-hover:text-accent transition">{product.name}</h3>
          </Link>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1">
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${i < Math.floor(product.rating) ? "fill-accent text-accent" : "text-muted"}`}
              />
            ))}
          </div>
          <span className="text-sm text-muted-foreground ml-2">({product.rating})</span>
        </div>

        {/* Price and Button */}
        <div className="flex items-center justify-between pt-2">
          <span className="text-2xl font-bold text-primary">${product.price}</span>
          <Button onClick={handleAddToCart} size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <ShoppingCart className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
