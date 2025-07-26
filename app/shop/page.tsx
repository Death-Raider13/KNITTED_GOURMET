import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function ShopPage() {
  // Mock product data
  const products = [
    {
      id: 1,
      name: "Hand-Knitted Scarf",
      price: "₦15,000",
      image: "/placeholder.svg?height=200&width=200",
      description: "Cozy and stylish hand-knitted scarf, perfect for any season.",
    },
    {
      id: 2,
      name: "Nigerian Chin Chin",
      price: "₦2,500",
      image: "/placeholder.svg?height=200&width=200",
      description: "Crispy and delicious Nigerian chin chin, a perfect snack.",
    },
    {
      id: 3,
      name: "Crocheted Tote Bag",
      price: "₦22,000",
      image: "/placeholder.svg?height=200&width=200",
      description: "Elegant and spacious crocheted tote bag, handmade with care.",
    },
    {
      id: 4,
      name: "Ankara Print Dress",
      price: "₦35,000",
      image: "/placeholder.svg?height=200&width=200",
      description: "Vibrant Ankara print dress, a fusion of tradition and modern style.",
    },
    {
      id: 5,
      name: "Beaded Necklace",
      price: "₦8,000",
      image: "/placeholder.svg?height=200&width=200",
      description: "Handcrafted beaded necklace, a unique accessory for any outfit.",
    },
    {
      id: 6,
      name: "Puff Puff Mix",
      price: "₦1,800",
      image: "/placeholder.svg?height=200&width=200",
      description: "Easy-to-use mix for making delicious Nigerian puff puff at home.",
    },
  ]

  return (
    <div className="container mx-auto px-4 py-8 md:px-6 lg:py-12">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Shop All Products</h1>
        <p className="mt-4 text-lg text-gray-600">Discover unique handcrafted items and delicious Nigerian treats.</p>
        <div className="mt-6 flex justify-center">
          <div className="relative w-full max-w-md">
            <Input className="pl-10 pr-4 py-2 rounded-md border" placeholder="Search products..." type="search" />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <Card key={product.id} className="flex flex-col">
            <CardHeader className="p-0">
              <Image
                alt={product.name}
                className="aspect-square w-full rounded-t-lg object-cover"
                height="200"
                src={product.image || "/placeholder.svg"}
                width="200"
              />
            </CardHeader>
            <CardContent className="p-4 flex-grow flex flex-col justify-between">
              <div>
                <CardTitle className="text-lg font-semibold">{product.name}</CardTitle>
                <CardDescription className="mt-1 text-sm text-gray-500 line-clamp-2">
                  {product.description}
                </CardDescription>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xl font-bold text-gray-900">{product.price}</span>
                <Button size="sm" asChild>
                  <Link href={`/products/${product.id}`}>View Details</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
