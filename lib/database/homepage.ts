import { createClient } from "@/lib/supabase/server"

export async function getHomepageStats() {
  const supabase = createClient()

  try {
    // Get total products count
    const { count: productsCount } = await supabase
      .from("products")
      .select("*", { count: "exact", head: true })
      .eq("status", "active")

    // Get total vendors count
    const { count: vendorsCount } = await supabase
      .from("vendors")
      .select("*", { count: "exact", head: true })
      .eq("status", "approved")

    // Get total users count
    const { count: usersCount } = await supabase.from("users").select("*", { count: "exact", head: true })

    return {
      products: productsCount || 0,
      vendors: vendorsCount || 0,
      users: usersCount || 0,
      states: 36, // Nigeria has 36 states
    }
  } catch (error) {
    console.error("Error fetching homepage stats:", error)
    return {
      products: 1000,
      vendors: 200,
      users: 50000,
      states: 36,
    }
  }
}

export async function getCategoriesWithCounts() {
  const supabase = createClient()

  try {
    const { data: categories, error } = await supabase
      .from("categories")
      .select(`
        *,
        products!inner(id)
      `)
      .eq("products.status", "active")

    if (error) throw error

    return (
      categories?.map((category) => ({
        name: category.name,
        slug: category.slug,
        description: category.description,
        image: category.image_url || `/placeholder.svg?height=300&width=400&text=${encodeURIComponent(category.name)}`,
        itemCount: `${category.products?.length || 0}+ items`,
      })) || []
    )
  } catch (error) {
    console.error("Error fetching categories:", error)
    // Return default categories as fallback
    return [
      {
        name: "Nigerian Confectioneries",
        slug: "nigerian-confectioneries",
        description: "Chin chin, puff puff, meat pie & more",
        image: "/placeholder.svg?height=300&width=400&text=Nigerian+Confectioneries",
        itemCount: "300+ items",
      },
      {
        name: "Crocheted Bags & Purses",
        slug: "crocheted-bags-purses",
        description: "Handmade Ankara & traditional bags",
        image: "/placeholder.svg?height=300&width=400&text=Crocheted+Bags",
        itemCount: "150+ items",
      },
      {
        name: "Nigerian Clothing",
        slug: "nigerian-clothing",
        description: "Ankara, Agbada, Dashiki & modern fashion",
        image: "/placeholder.svg?height=300&width=400&text=Nigerian+Clothing",
        itemCount: "400+ items",
      },
      {
        name: "Nigerian Accessories",
        slug: "nigerian-accessories",
        description: "Beads, jewelry & fashion accessories",
        image: "/placeholder.svg?height=300&width=400&text=Nigerian+Accessories",
        itemCount: "250+ items",
      },
    ]
  }
}

export async function getSpotlightVendors() {
  const supabase = createClient()

  try {
    const { data: vendors, error } = await supabase
      .from("vendors")
      .select(`
        *,
        products!inner(id),
        reviews(rating)
      `)
      .eq("status", "approved")
      .eq("products.status", "active")
      .order("created_at", { ascending: false })
      .limit(3)

    if (error) throw error

    return (
      vendors?.map((vendor) => {
        const ratings = vendor.reviews?.map((r) => r.rating) || []
        const avgRating = ratings.length > 0 ? ratings.reduce((sum, rating) => sum + rating, 0) / ratings.length : 4.5

        return {
          id: vendor.id,
          name: vendor.business_name,
          description: vendor.description || `Quality products from ${vendor.business_name}`,
          location: `${vendor.city}, ${vendor.state}`,
          rating: Math.round(avgRating * 10) / 10,
          reviews: ratings.length,
          products: vendor.products?.length || 0,
          image:
            vendor.logo_url || `/placeholder.svg?height=200&width=200&text=${encodeURIComponent(vendor.business_name)}`,
          badge: avgRating >= 4.8 ? "Top Rated" : avgRating >= 4.5 ? "Premium" : "Verified",
          specialties: vendor.categories?.slice(0, 3) || ["Handcrafted", "Quality", "Authentic"],
        }
      }) || []
    )
  } catch (error) {
    console.error("Error fetching spotlight vendors:", error)
    // Return default vendors as fallback
    return [
      {
        id: 1,
        name: "Sweet Lagos Confectionery",
        description:
          "Premium Nigerian confectioneries and traditional sweets made with local ingredients and authentic recipes.",
        location: "Lagos, Nigeria",
        rating: 4.9,
        reviews: 342,
        products: 45,
        image: "/placeholder.svg?height=200&width=200&text=Sweet+Lagos",
        badge: "Top Rated",
        specialties: ["Chin Chin", "Puff Puff", "Meat Pie"],
      },
      {
        id: 2,
        name: "Ankara Crafts Nigeria",
        description:
          "Beautiful handwoven bags and accessories made with authentic Nigerian Ankara fabrics and traditional techniques.",
        location: "Abuja, Nigeria",
        rating: 4.8,
        reviews: 198,
        products: 67,
        image: "/placeholder.svg?height=200&width=200&text=Ankara+Crafts",
        badge: "Eco-Friendly",
        specialties: ["Ankara Bags", "Traditional Bags", "Accessories"],
      },
      {
        id: 3,
        name: "Nigerian Beads & Jewelry",
        description:
          "Unique handcrafted jewelry pieces featuring traditional Nigerian beads and ethically sourced materials.",
        location: "Kano, Nigeria",
        rating: 5.0,
        reviews: 156,
        products: 89,
        image: "/placeholder.svg?height=200&width=200&text=Nigerian+Beads",
        badge: "Premium",
        specialties: ["Beads", "Necklaces", "Bracelets"],
      },
    ]
  }
}
