import { Suspense } from "react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ShopContent } from "@/components/shop/shop-content"

export default function ShopPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Suspense fallback={<div className="container mx-auto px-4 py-8">Loading products...</div>}>
          <ShopContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
