import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, Heart, ShoppingCart } from "lucide-react"
import { getFeaturedProducts } from "@/lib/database/products"

export async function FeaturedProducts() {
  const products = await getFeaturedProducts(4)

  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Featured Products</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our handpicked selection of exceptional Nigerian items from our most talented vendors
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => {
            const primaryImage = product.product_images?.find((img) => img.is_primary) || product.product_images?.[0]
            const hasDiscount = product.compare_price_naira && product.compare_price_naira > product.price_naira

            return (
              <Card key={product.id} className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
                <div className="relative aspect-square overflow-hidden">
                  {product.is_featured && <Badge className="absolute top-3 left-3 z-10 bg-green-600">Featured</Badge>}
                  {hasDiscount && (
                    <Badge className="absolute top-3 left-3 z-10 bg-red-600 mt-8">
                      -
                      {Math.round(
                        ((product.compare_price_naira! - product.price_naira) / product.compare_price_naira!) * 100,
                      )}
                      %
                    </Badge>
                  )}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-3 right-3 z-10 bg-white/80 hover:bg-white"
                  >
                    <Heart className="h-4 w-4" />
                  </Button>
                  <img
                    src={primaryImage?.image_url || "/placeholder.svg?height=300&width=300&text=Product+Image"}
                    alt={primaryImage?.alt_text || product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                  <Button
                    size="sm"
                    className="absolute bottom-3 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-green-600 hover:bg-green-700"
                  >
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Add to Cart
                  </Button>
                </div>

                <CardContent className="p-4">
                  <div className="space-y-2">
                    <div className="text-xs text-muted-foreground">{product.vendor_profiles?.business_name}</div>
                    <h3 className="font-semibold text-sm leading-tight hover:text-green-600 transition-colors">
                      <Link href={`/products/${product.id}`}>{product.name}</Link>
                    </h3>

                    <div className="flex items-center space-x-1">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-3 w-3 ${i < 4 ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-muted-foreground">4.8 (124)</span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-lg text-green-600">₦{product.price_naira.toLocaleString()}</span>
                      {product.compare_price_naira && (
                        <span className="text-sm text-muted-foreground line-through">
                          ₦{product.compare_price_naira.toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="text-center mt-12">
          <Button
            size="lg"
            variant="outline"
            className="border-green-600 text-green-600 hover:bg-green-50 bg-transparent"
            asChild
          >
            <Link href="/shop">View All Products</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
