"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Heart, ShoppingCart, Star, Search, Filter } from "lucide-react"
import { getAllProducts, getCategories, type Product } from "@/lib/database/products"
import Link from "next/link"

interface Category {
  id: number
  name: string
  slug: string
}

export function ShopContent() {
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("featured")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [total, setTotal] = useState(0)

  useEffect(() => {
    loadData()
  }, [searchQuery, sortBy, selectedCategory])

  const loadData = async () => {
    setLoading(true)
    try {
      const [productsResult, categoriesData] = await Promise.all([
        getAllProducts({
          category: selectedCategory,
          search: searchQuery,
          sortBy: sortBy,
          limit: 50,
        }),
        getCategories(),
      ])

      setProducts(productsResult.products)
      setTotal(productsResult.total)
      setCategories(categoriesData)
    } catch (error) {
      console.error("Error loading shop data:", error)
    } finally {
      setLoading(false)
    }
  }

  const categoryOptions = [
    { id: "all", name: "All Products", count: total },
    ...categories.map((cat) => ({
      id: cat.slug,
      name: cat.name,
      count: products.filter((p) => p.categories?.slug === cat.slug).length,
    })),
  ]

  return (
    <>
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
              <div className="p-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Filter className="h-5 w-5" />
                  Categories
                </h3>
                <div className="space-y-2">
                  {categoryOptions.map((category) => (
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
              </div>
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
                    : categoryOptions.find((c) => c.id === selectedCategory)?.name}
                </h2>
                <p className="text-muted-foreground">{products.length} products found</p>
              </div>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">Featured</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="newest">Newest</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Products Grid */}
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <Card key={i} className="animate-pulse">
                    <div className="h-48 bg-gray-200 rounded-t-lg"></div>
                    <CardContent className="p-4">
                      <div className="space-y-2">
                        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                        <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                        <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => {
                  const primaryImage =
                    product.product_images?.find((img) => img.is_primary) || product.product_images?.[0]
                  const hasDiscount = product.compare_price_naira && product.compare_price_naira > product.price_naira

                  return (
                    <Card key={product.id} className="group hover:shadow-lg transition-shadow">
                      <div className="relative">
                        <img
                          src={primaryImage?.image_url || "/placeholder.svg?height=200&width=300&text=Product+Image"}
                          alt={primaryImage?.alt_text || product.name}
                          className="w-full h-48 object-cover rounded-t-lg"
                        />
                        <div className="absolute top-2 left-2 flex flex-col gap-1">
                          {product.is_featured && <Badge className="bg-blue-600">Featured</Badge>}
                          {hasDiscount && (
                            <Badge className="bg-red-600">
                              -
                              {Math.round(
                                ((product.compare_price_naira! - product.price_naira) / product.compare_price_naira!) *
                                  100,
                              )}
                              %
                            </Badge>
                          )}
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
                          <Link href={`/products/${product.id}`}>
                            <h3 className="font-semibold line-clamp-2 hover:text-green-600 transition-colors">
                              {product.name}
                            </h3>
                          </Link>
                          <p className="text-sm text-muted-foreground">{product.vendor_profiles?.business_name}</p>
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm font-medium">4.8</span>
                            <span className="text-sm text-muted-foreground">(124)</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="text-lg font-bold">₦{product.price_naira.toLocaleString()}</span>
                              {product.compare_price_naira && (
                                <span className="text-sm text-muted-foreground line-through">
                                  ₦{product.compare_price_naira.toLocaleString()}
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
                  )
                })}
              </div>
            )}

            {!loading && products.length === 0 && (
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
    </>
  )
}
