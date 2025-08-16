"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Star, Heart, ShoppingCart, Minus, Plus, Truck, Shield, RotateCcw } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

interface Product {
  id: number
  name: string
  price: number
  originalPrice?: number
  rating: number
  reviews: number
  images: string[]
  description: string
  vendor: {
    name: string
    rating: number
    location: string
    image: string
  }
  category: string
  inStock: boolean
  stockCount: number
  specifications: { [key: string]: string }
  features: string[]
}

const mockProduct: Product = {
  id: 1,
  name: "Premium Nigerian Chin Chin (500g)",
  price: 2500,
  originalPrice: 3000,
  rating: 4.8,
  reviews: 124,
  images: [
    "/images/products/confectionery-1.png",
    "/images/products/confectionery-2.png",
    "/placeholder.svg?height=400&width=400&text=Chin+Chin+Detail",
    "/placeholder.svg?height=400&width=400&text=Packaging",
  ],
  description:
    "Authentic Nigerian chin chin made with premium ingredients and traditional recipes passed down through generations. Each batch is carefully crafted to ensure the perfect crunch and flavor that reminds you of home.",
  vendor: {
    name: "Sweet Lagos Confectionery",
    rating: 4.9,
    location: "Lagos, Nigeria",
    image: "/images/vendors/vendor-1.png",
  },
  category: "confectioneries",
  inStock: true,
  stockCount: 25,
  specifications: {
    Weight: "500g",
    Ingredients: "Flour, Sugar, Oil, Spices",
    "Shelf Life": "3 months",
    Origin: "Lagos, Nigeria",
    Packaging: "Sealed plastic container",
  },
  features: [
    "Made with premium local ingredients",
    "Traditional family recipe",
    "Crispy and flavorful",
    "Long shelf life",
    "Authentic Nigerian taste",
  ],
}

export default function ProductDetailPage() {
  const params = useParams()
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState("description")

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-8">
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <nav className="mb-8">
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Link href="/" className="hover:text-green-600">
                Home
              </Link>
              <span>/</span>
              <Link href="/shop" className="hover:text-green-600">
                Shop
              </Link>
              <span>/</span>
              <Link href={`/categories/${mockProduct.category}`} className="hover:text-green-600">
                {mockProduct.category}
              </Link>
              <span>/</span>
              <span className="text-foreground">{mockProduct.name}</span>
            </div>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Images */}
            <div className="space-y-4">
              <div className="aspect-square overflow-hidden rounded-lg border">
                <Image
                  src={mockProduct.images[selectedImage] || "/placeholder.svg"}
                  alt={mockProduct.name}
                  width={600}
                  height={600}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="grid grid-cols-4 gap-2">
                {mockProduct.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square overflow-hidden rounded-lg border-2 ${
                      selectedImage === index ? "border-green-600" : "border-gray-200"
                    }`}
                  >
                    <Image
                      src={image || "/placeholder.svg"}
                      alt={`${mockProduct.name} ${index + 1}`}
                      width={150}
                      height={150}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold mb-2">{mockProduct.name}</h1>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="flex items-center space-x-1">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(mockProduct.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {mockProduct.rating} ({mockProduct.reviews} reviews)
                    </span>
                  </div>
                  <Badge variant="secondary" className="bg-green-50 text-green-700">
                    {mockProduct.inStock ? "In Stock" : "Out of Stock"}
                  </Badge>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <span className="text-3xl font-bold text-green-600">₦{mockProduct.price.toLocaleString()}</span>
                {mockProduct.originalPrice && (
                  <span className="text-xl text-muted-foreground line-through">
                    ₦{mockProduct.originalPrice.toLocaleString()}
                  </span>
                )}
                {mockProduct.originalPrice && (
                  <Badge className="bg-red-600">
                    Save{" "}
                    {Math.round(((mockProduct.originalPrice - mockProduct.price) / mockProduct.originalPrice) * 100)}%
                  </Badge>
                )}
              </div>

              <p className="text-muted-foreground">{mockProduct.description}</p>

              {/* Vendor Info */}
              <Card className="border-green-100">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <Image
                      src={mockProduct.vendor.image || "/placeholder.svg"}
                      alt={mockProduct.vendor.name}
                      width={48}
                      height={48}
                      className="rounded-full"
                    />
                    <div>
                      <h3 className="font-semibold">{mockProduct.vendor.name}</h3>
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-3 w-3 ${
                                i < Math.floor(mockProduct.vendor.rating)
                                  ? "fill-yellow-400 text-yellow-400"
                                  : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                        <span>{mockProduct.vendor.rating}</span>
                        <span>•</span>
                        <span>{mockProduct.vendor.location}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quantity and Add to Cart */}
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <span className="font-medium">Quantity:</span>
                  <div className="flex items-center border rounded-lg">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={quantity <= 1}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="px-4 py-2 font-medium">{quantity}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setQuantity(Math.min(mockProduct.stockCount, quantity + 1))}
                      disabled={quantity >= mockProduct.stockCount}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  <span className="text-sm text-muted-foreground">{mockProduct.stockCount} available</span>
                </div>

                <div className="flex space-x-4">
                  <Button size="lg" className="flex-1 bg-green-600 hover:bg-green-700" disabled={!mockProduct.inStock}>
                    <ShoppingCart className="h-5 w-5 mr-2" />
                    Add to Cart
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-green-600 text-green-600 hover:bg-green-50 bg-transparent"
                  >
                    <Heart className="h-5 w-5 mr-2" />
                    Wishlist
                  </Button>
                </div>
              </div>

              {/* Features */}
              <div className="space-y-3">
                <div className="flex items-center space-x-2 text-sm">
                  <Truck className="h-4 w-4 text-green-600" />
                  <span>Free delivery within Lagos</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Shield className="h-4 w-4 text-green-600" />
                  <span>Quality guarantee</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <RotateCcw className="h-4 w-4 text-green-600" />
                  <span>7-day return policy</span>
                </div>
              </div>
            </div>
          </div>

          {/* Product Details Tabs */}
          <div className="mt-16">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-3 bg-green-50">
                <TabsTrigger
                  value="description"
                  className="data-[state=active]:bg-green-600 data-[state=active]:text-white"
                >
                  Description
                </TabsTrigger>
                <TabsTrigger
                  value="specifications"
                  className="data-[state=active]:bg-green-600 data-[state=active]:text-white"
                >
                  Specifications
                </TabsTrigger>
                <TabsTrigger
                  value="reviews"
                  className="data-[state=active]:bg-green-600 data-[state=active]:text-white"
                >
                  Reviews ({mockProduct.reviews})
                </TabsTrigger>
              </TabsList>

              <TabsContent value="description" className="mt-6">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Product Description</h3>
                    <p className="text-muted-foreground mb-6">{mockProduct.description}</p>
                    <h4 className="font-semibold mb-3">Key Features:</h4>
                    <ul className="space-y-2">
                      {mockProduct.features.map((feature, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <span className="text-green-600 mt-1">•</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="specifications" className="mt-6">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Product Specifications</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {Object.entries(mockProduct.specifications).map(([key, value]) => (
                        <div key={key} className="flex justify-between py-2 border-b">
                          <span className="font-medium">{key}:</span>
                          <span className="text-muted-foreground">{value}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="reviews" className="mt-6">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Customer Reviews</h3>
                    <div className="space-y-6">
                      {[
                        {
                          name: "Adunni Okafor",
                          rating: 5,
                          date: "2 days ago",
                          comment:
                            "Amazing chin chin! Tastes just like my grandmother used to make. Will definitely order again.",
                          verified: true,
                        },
                        {
                          name: "Kemi Adebayo",
                          rating: 5,
                          date: "1 week ago",
                          comment: "Fast delivery and excellent packaging. The chin chin was fresh and delicious!",
                          verified: true,
                        },
                        {
                          name: "Emeka Nwankwo",
                          rating: 4,
                          date: "2 weeks ago",
                          comment: "Good quality product. Could use a bit more spice but overall satisfied.",
                          verified: false,
                        },
                      ].map((review, index) => (
                        <div key={index} className="border-b pb-4">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <div className="flex items-center space-x-2">
                                <span className="font-medium">{review.name}</span>
                                {review.verified && (
                                  <Badge variant="secondary" className="text-xs bg-green-50 text-green-700">
                                    Verified Purchase
                                  </Badge>
                                )}
                              </div>
                              <div className="flex items-center space-x-2 mt-1">
                                <div className="flex">
                                  {[...Array(5)].map((_, i) => (
                                    <Star
                                      key={i}
                                      className={`h-3 w-3 ${
                                        i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                                      }`}
                                    />
                                  ))}
                                </div>
                                <span className="text-xs text-muted-foreground">{review.date}</span>
                              </div>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground">{review.comment}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
