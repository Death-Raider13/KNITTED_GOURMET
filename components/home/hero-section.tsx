"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Star, ShoppingBag } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const heroSlides = [
  {
    id: 1,
    title: "Authentic Nigerian Craftsmanship",
    subtitle: "Discover Premium Handmade Products",
    description:
      "From traditional confectioneries to beautiful crocheted bags, explore Nigeria's finest handcrafted items made by skilled artisans across the country.",
    image: "/images/hero-main.png",
    cta: "Shop Now",
    ctaLink: "/shop",
    badge: "New Collection",
  },
  {
    id: 2,
    title: "Support Local Artisans",
    subtitle: "Every Purchase Makes a Difference",
    description:
      "When you shop with us, you're directly supporting Nigerian craftspeople and preserving traditional skills for future generations.",
    image: "/images/hero-secondary.png",
    cta: "Meet Our Vendors",
    ctaLink: "/vendors",
    badge: "Community Impact",
  },
  {
    id: 3,
    title: "Premium Nigerian Confectioneries",
    subtitle: "Taste of Home, Delivered Fresh",
    description:
      "Enjoy authentic Nigerian sweets and snacks made with traditional recipes and the finest local ingredients.",
    image: "/images/categories/confectioneries.png",
    cta: "Order Now",
    ctaLink: "/categories/nigerian-confectioneries",
    badge: "Fresh Daily",
  },
]

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
  }

  return (
    <section className="relative h-[600px] lg:h-[700px] overflow-hidden bg-gradient-to-r from-green-50 to-red-50">
      {/* Background Images */}
      {heroSlides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={slide.image || "/placeholder.svg"}
            alt={slide.title}
            fill
            className="object-cover"
            priority={index === 0}
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
        <div className="max-w-2xl text-white">
          <div className="mb-4">
            <span className="inline-block bg-green-600 text-white px-4 py-2 rounded-full text-sm font-medium">
              {heroSlides[currentSlide].badge}
            </span>
          </div>

          <h1 className="text-4xl lg:text-6xl font-bold mb-4 leading-tight">{heroSlides[currentSlide].title}</h1>

          <h2 className="text-xl lg:text-2xl mb-6 text-green-100">{heroSlides[currentSlide].subtitle}</h2>

          <p className="text-lg mb-8 text-gray-200 leading-relaxed">{heroSlides[currentSlide].description}</p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8 py-3" asChild>
              <Link href={heroSlides[currentSlide].ctaLink}>
                <ShoppingBag className="mr-2 h-5 w-5" />
                {heroSlides[currentSlide].cta}
              </Link>
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-green-600 px-8 py-3 bg-transparent"
              asChild
            >
              <Link href="/about">Learn More</Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="flex items-center space-x-8 mt-8">
            <div className="text-center">
              <div className="text-2xl font-bold">200+</div>
              <div className="text-sm text-gray-300">Vendors</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">1,000+</div>
              <div className="text-sm text-gray-300">Products</div>
            </div>
            <div className="text-center">
              <div className="flex items-center">
                <Star className="h-5 w-5 fill-yellow-400 text-yellow-400 mr-1" />
                <span className="text-2xl font-bold">4.9</span>
              </div>
              <div className="text-sm text-gray-300">Rating</div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-colors"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-colors"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors ${index === currentSlide ? "bg-white" : "bg-white/50"}`}
          />
        ))}
      </div>
    </section>
  )
}
