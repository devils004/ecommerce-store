"use client"

import { useState } from "react"
import ProductCard from "@/components/product-card"

const SAMPLE_PRODUCTS = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    price: 199.99,
    image: "/wireless-headphones.jpg",
    category: "Electronics",
    rating: 4.8,
  },
  {
    id: 2,
    name: "Luxury Watch",
    price: 349.99,
    image: "/luxury-watch.jpg",
    category: "Accessories",
    rating: 4.9,
  },
  {
    id: 3,
    name: "Designer Sunglasses",
    price: 249.99,
    image: "/designer-sunglasses.jpg",
    category: "Accessories",
    rating: 4.7,
  },
  {
    id: 4,
    name: "Smart Home Hub",
    price: 129.99,
    image: "/smart-home-hub.jpg",
    category: "Electronics",
    rating: 4.6,
  },
  {
    id: 5,
    name: "Premium Leather Bag",
    price: 299.99,
    image: "/leather-bag.jpg",
    category: "Fashion",
    rating: 4.8,
  },
  {
    id: 6,
    name: "Minimalist Desk Lamp",
    price: 89.99,
    image: "/desk-lamp.jpg",
    category: "Home",
    rating: 4.5,
  },
]

export default function ProductGrid() {
  const [selectedCategory, setSelectedCategory] = useState("All")

  const categories = ["All", "Electronics", "Accessories", "Fashion", "Home"]
  const filteredProducts =
    selectedCategory === "All" ? SAMPLE_PRODUCTS : SAMPLE_PRODUCTS.filter((p) => p.category === selectedCategory)

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Collection</h2>
          <p className="text-muted-foreground text-lg">Handpicked items for the discerning customer</p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition ${
                selectedCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-foreground hover:bg-muted"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
