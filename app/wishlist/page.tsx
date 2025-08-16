"use client"

import { useState } from "react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, ShoppingCart, X, Heart } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

interface WishlistItem {
  id: number
  name: string
  price: number
  originalPrice?: number
  image: string
  vendor: string
  rating: number
  reviews: number
  inStock: boolean
  addedDate: string
}

export default function WishlistPage() {
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([
    {
      id: 1,
      name: "Premium Nigerian Chin Chin (500g)",
      price: 2500,
      originalPrice: 3000,
      image: "/images/products/confectionery-1.png",
      vendor: "Sweet Lagos Confectionery",
      rating: 4.8,
      reviews: 124,
      inStock: true,
      addedDate: "2 days ago",
    },
    {
      id: 2,
      name: "Handwoven Ankara Bag",
      price: 8500,
      image: "/images/products/crocheted-bag-1.png",
      vendor: "Adunni Crafts",
      rating: 4.9,
      reviews: 89,
      inStock: true,
      addedDate: "1 week ago",
    },
    {
      id: 3,
      name: "Traditional Beaded Necklace",
      price: 12000,
      originalPrice: 15000,
      image: "/images/products/jewelry-set-1.png",
      vendor: "Royal Beads",
      rating: 4.7,
      reviews: 56,
      inStock: false,
      addedDate: "2 weeks ago",
    },
  ])

  const removeFromWishlist = (id: number) => {
    setWishlistItems((items) => items.filter((item) => item.id !== id))
  }

  const moveToCart = (id: number) => {
    // In a real app, this would add to cart and optionally remove from wishlist
    console.log(`Moving item ${id} to cart`)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-8">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">My Wishlist</h1>
            <p className="text-muted-foreground">
              {wishlistItems.length} {wishlistItems.length === 1 ? "item" : "items"} saved for later
            </p>
          </div>

          {wishlistItems.length === 0 ? (
            <div className="text-center py-16">
              <Heart className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Your wishlist is empty</h3>
              <p className="text-muted-foreground mb-6">Save items you love to your wishlist and shop them later</p>
              <Button asChild className="bg-green-600 hover:bg-green-700">
                <Link href="/shop">Continue Shopping</Link>
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              {wishlistItems.map((item) => (
                <Card key={item.id} className="overflow-hidden">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="relative w-full md:w-48 h-48 flex-shrink-0">
                        <Image
                          src={item.image || "/placeholder.svg"}
                          alt={item.name}
                          fill
                          className="object-cover rounded-lg"
                        />
                        <Button
                          size="icon"
                          variant="ghost"
                          className="absolute top-2 right-2 bg-white/80 hover:bg-white"
                          onClick={() => removeFromWishlist(item.id)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>

                      <div className="flex-1 space-y-4">
                        <div>
                          <h3 className="text-lg font-semibold mb-1">
                            <Link href={`/products/${item.id}`} className="hover:text-green-600">
                              {item.name}
                            </Link>
                          </h3>
                          <p className="text-sm text-muted-foreground mb-2">by {item.vendor}</p>
                          <div className="flex items-center space-x-2 mb-2">
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`h-4 w-4 ${
                                    i < Math.floor(item.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="text-sm text-muted-foreground">
                              {item.rating} ({item.reviews} reviews)
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Badge variant={item.inStock ? "secondary" : "destructive"}>
                              {item.inStock ? "In Stock" : "Out of Stock"}
                            </Badge>
                            <span className="text-xs text-muted-foreground">Added {item.addedDate}</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <span className="text-xl font-bold text-green-600">₦{item.price.toLocaleString()}</span>
                            {item.originalPrice && (
                              <span className="text-sm text-muted-foreground line-through">
                                ₦{item.originalPrice.toLocaleString()}
                              </span>
                            )}
                          </div>

                          <div className="flex space-x-2">
                            <Button
                              variant="outline"
                              onClick={() => removeFromWishlist(item.id)}
                              className="border-red-200 text-red-600 hover:bg-red-50"
                            >
                              Remove
                            </Button>
                            <Button
                              onClick={() => moveToCart(item.id)}
                              disabled={!item.inStock}
                              className="bg-green-600 hover:bg-green-700"
                            >
                              <ShoppingCart className="h-4 w-4 mr-2" />
                              Add to Cart
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              <div className="flex justify-between items-center pt-6 border-t">
                <Button variant="outline" asChild>
                  <Link href="/shop">Continue Shopping</Link>
                </Button>
                <Button
                  className="bg-green-600 hover:bg-green-700"
                  onClick={() => {
                    const inStockItems = wishlistItems.filter((item) => item.inStock)
                    if (inStockItems.length > 0) {
                      console.log("Adding all in-stock items to cart")
                    }
                  }}
                >
                  Add All to Cart ({wishlistItems.filter((item) => item.inStock).length})
                </Button>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
