"use client"

import { useState } from "react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Heart, ShoppingCart, Star, Search, Filter } from "lucide-react"

export default function ShopPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("featured")
  const [selectedCategory, setSelectedCategory] = useState("all")

  // Mock product data
  const products = [
    {
      id: 1,
      name: "Traditional Nigerian Chin Chin",
      price: 2500,
      originalPrice: 3000,
      image: "/placeholder.jpg",
      category: "confectioneries",
      vendor: "Mama Kemi's Kitchen",
      rating: 4.8,
      reviews: 124,
      isNew: true,
      discount: 17,
    },
    {
      id: 2,
      name: "Handwoven Ankara Bag",
      price: 8500,
      image: "/placeholder.jpg",
      category: "bags",
      vendor: "Adunni Crafts",
      rating: 4.9,
      reviews: 89,
      isFeatured: true,
    },
    {
      id: 3,
      name: "Coconut Candy (Biscuit Bone)",
      price: 1800,
      image: "/placeholder.jpg",
      category: "confectioneries",
      vendor: "Sweet Lagos",
      rating: 4.7,
      reviews: 156,
    },
    {
      id: 4,
      name: "Crocheted Evening Purse",
      price: 12000,
      originalPrice: 15000,
      image: "/placeholder.jpg",
      category: "bags",
      vendor: "Kemi's Crochet Corner",
      rating: 4.6,
      reviews: 67,
      discount: 20,
    },
    {
      id: 5,
      name: "Nigerian Meat Pie",
      price: 800,
      image: "/placeholder.jpg",
      category: "confectioneries",
      vendor: "Bukky's Bakery",
      rating: 4.9,
      reviews: 203,
      isPopular: true,
    },
    {
      id: 6,
      name: "Beaded Jewelry Set",
      price: 6500,
      image: "/placeholder.jpg",
      category: "accessories",
      vendor: "Royal Beads",
      rating: 4.5,
      reviews: 78,
    },
  ]

  const categories = [
    { id: "all", name: "All Products", count: products.length },
    { id: "confectioneries", name: "Confectioneries", count: 3 },
    { id: "bags", name: "Bags & Purses", count: 2 },
    { id: "accessories", name: "Accessories", count: 1 },
  ]

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.vendor.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-green-600 to-red-600 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Shop Nigerian Products</h1>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Discover authentic Nigerian confectioneries, handcrafted bags, and beautiful accessories
            </p>
            <div className="max-w-md mx-auto">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  type="search"
                  placeholder="Search products..."
                  className="pl-10 pr-4 py-3 text-black"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <aside className="lg:w-64">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Filter className="h-5 w-5" />
                    Categories
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <Button
                        key={category.id}
                        variant={selectedCategory === category.id ? "default" : "ghost"}
                        className="w-full justify-between"
                        onClick={() => setSelectedCategory(category.id)}
                      >
                        {category.name}
                        <Badge variant="secondary">{category.count}</Badge>
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </aside>

            {/* Main Content */}
            <div className="flex-1">
              {/* Filters and Sort */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div>
                  <h2 className="text-2xl font-bold">
                    {selectedCategory === "all"
                      ? "All Products"
                      : categories.find((c) => c.id === selectedCategory)?.name}
                  </h2>
                  <p className="text-muted-foreground">{filteredProducts.length} products found</p>
                </div>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="featured">Featured</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                    <SelectItem value="newest">Newest</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Products Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <Card key={product.id} className="group hover:shadow-lg transition-shadow">
                    <div className="relative">
                      <img
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        className="w-full h-48 object-cover rounded-t-lg"
                      />
                      <div className="absolute top-2 left-2 flex flex-col gap-1">
                        {product.isNew && <Badge className="bg-green-600">New</Badge>}
                        {product.isFeatured && <Badge className="bg-blue-600">Featured</Badge>}
                        {product.isPopular && <Badge className="bg-orange-600">Popular</Badge>}
                        {product.discount && <Badge className="bg-red-600">-{product.discount}%</Badge>}
                      </div>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-white/80 hover:bg-white"
                      >
                        <Heart className="h-4 w-4" />
                      </Button>
                    </div>
                    <CardContent className="p-4">
                      <div className="space-y-2">
                        <h3 className="font-semibold line-clamp-2">{product.name}</h3>
                        <p className="text-sm text-muted-foreground">{product.vendor}</p>
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm font-medium">{product.rating}</span>
                          <span className="text-sm text-muted-foreground">({product.reviews})</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-lg font-bold">₦{product.price.toLocaleString()}</span>
                            {product.originalPrice && (
                              <span className="text-sm text-muted-foreground line-through">
                                ₦{product.originalPrice.toLocaleString()}
                              </span>
                            )}
                          </div>
                        </div>
                        <Button className="w-full bg-green-600 hover:bg-green-700">
                          <ShoppingCart className="h-4 w-4 mr-2" />
                          Add to Cart
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {filteredProducts.length === 0 && (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">🔍</div>
                  <h3 className="text-xl font-semibold mb-2">No products found</h3>
                  <p className="text-muted-foreground mb-4">Try adjusting your search or filter criteria</p>
                  <Button
                    onClick={() => {
                      setSearchQuery("")
                      setSelectedCategory("all")
                    }}
                  >
                    Clear Filters
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
