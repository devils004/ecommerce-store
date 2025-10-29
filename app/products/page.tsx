"use client"

import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import ProductCard from "@/components/product-card"
import WhatsAppButton from "@/components/whatsapp-button"

const ALL_PRODUCTS = [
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
  {
    id: 7,
    name: "Portable Speaker",
    price: 149.99,
    image: "/portable-speaker.jpg",
    category: "Electronics",
    rating: 4.7,
  },
  {
    id: 8,
    name: "Silk Scarf",
    price: 79.99,
    image: "/silk-scarf.jpg",
    category: "Fashion",
    rating: 4.6,
  },
  {
    id: 9,
    name: "Coffee Maker",
    price: 159.99,
    image: "/coffee-maker.jpg",
    category: "Home",
    rating: 4.8,
  },
]

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [sortBy, setSortBy] = useState("featured")

  const categories = ["All", "Electronics", "Accessories", "Fashion", "Home"]

  const filteredProducts = ALL_PRODUCTS.filter((p) => selectedCategory === "All" || p.category === selectedCategory)

  if (sortBy === "price-low") {
    filteredProducts.sort((a, b) => a.price - b.price)
  } else if (sortBy === "price-high") {
    filteredProducts.sort((a, b) => b.price - a.price)
  } else if (sortBy === "rating") {
    filteredProducts.sort((a, b) => b.rating - a.rating)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold mb-8">All Products</h1>

        {/* Filters */}
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Category Filter */}
          <div className="md:col-span-1">
            <h3 className="font-semibold mb-4">Category</h3>
            <div className="space-y-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`block w-full text-left px-4 py-2 rounded-lg transition ${
                    selectedCategory === category ? "bg-primary text-primary-foreground" : "hover:bg-secondary"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          <div className="md:col-span-3">
            {/* Sort */}
            <div className="mb-6 flex justify-between items-center">
              <p className="text-muted-foreground">Showing {filteredProducts.length} products</p>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-border rounded-lg bg-background"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>

            {/* Products */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
      <WhatsAppButton />
    </div>
  )
}
