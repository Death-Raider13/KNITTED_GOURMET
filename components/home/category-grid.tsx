import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"
import Image from "next/image"

const categories = [
  {
    name: "Nigerian Confectioneries",
    slug: "nigerian-confectioneries",
    description: "Chin chin, puff puff, meat pie & more",
    image: "/images/categories/confectioneries.png",
    itemCount: "300+ items",
  },
  {
    name: "Crocheted Bags & Purses",
    slug: "crocheted-bags-purses",
    description: "Handmade Ankara & traditional bags",
    image: "/images/categories/crocheted-bags.png",
    itemCount: "150+ items",
  },
  {
    name: "Nigerian Clothing",
    slug: "nigerian-clothing",
    description: "Ankara, Agbada, Dashiki & modern fashion",
    image: "/images/categories/nigerian-clothing.png",
    itemCount: "400+ items",
  },
  {
    name: "Nigerian Accessories",
    slug: "nigerian-accessories",
    description: "Beads, jewelry & fashion accessories",
    image: "/images/categories/accessories.png",
    itemCount: "250+ items",
  },
]

export function CategoryGrid() {
  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Shop by Category</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our curated collection of authentic Nigerian handcrafted items from talented artisans across Nigeria
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link key={category.slug} href={`/categories/${category.slug}`}>
              <Card className="group hover:shadow-lg transition-all duration-300 overflow-hidden border-green-100 hover:border-green-200">
                <div className="aspect-[4/3] overflow-hidden relative">
                  <Image
                    src={category.image || "/placeholder.svg"}
                    alt={category.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-white/90 backdrop-blur-sm rounded-full p-3">
                      <ArrowRight className="h-6 w-6 text-green-600" />
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-semibold group-hover:text-green-600 transition-colors">
                      {category.name}
                    </h3>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{category.description}</p>
                  <div className="text-xs font-medium text-green-600">{category.itemCount}</div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
