"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { SheetTrigger, SheetContent, Sheet } from "@/components/ui/sheet"
import { MenuIcon, ShoppingCartIcon, UserIcon, Search } from "lucide-react" // Import Search icon
import { Input } from "@/components/ui/input"
import { DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenu } from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useEffect, useState } from "react"
import { getUserSessionAction, logoutAction } from "@/actions/auth"
import { useRouter } from "next/navigation"

export function Header() {
  const [user, setUser] = useState<any>(null)
  const router = useRouter()

  useEffect(() => {
    const fetchUser = async () => {
      const session = await getUserSessionAction()
      if (session.success) {
        setUser(session.user)
      } else {
        setUser(null)
      }
    }
    fetchUser()
  }, [])

  const handleLogout = async () => {
    await logoutAction()
    setUser(null)
    router.push("/auth/signin")
  }

  return (
    <header className="flex h-16 w-full items-center justify-between px-4 md:px-6 border-b">
      <Link className="flex items-center gap-2" href="/">
        <img src="/knitted-gourmet-logo.png" alt="KNITTED_GOURMET Logo" className="h-8 w-auto" />
        <span className="sr-only">KNITTED_GOURMET</span>
      </Link>
      <nav className="hidden md:flex items-center gap-6">
        <Link className="font-medium hover:underline" href="/shop">
          Shop Now
        </Link>
        <Link className="font-medium hover:underline" href="/vendors">
          Vendors
        </Link>
        <Link className="font-medium hover:underline" href="/categories/nigerian-confectioneries">
          Confectioneries
        </Link>
        <Link className="font-medium hover:underline" href="/categories/crocheted-bags-purses">
          Bags & Purses
        </Link>
        <Link className="font-medium hover:underline" href="/categories/nigerian-clothing">
          Clothing
        </Link>
        <Link className="font-medium hover:underline" href="/categories/nigerian-accessories">
          Accessories
        </Link>
      </nav>
      <div className="flex items-center gap-4">
        <div className="relative hidden md:block">
          <Input className="pl-8" placeholder="Search products..." type="search" />
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" /> {/* Replaced SearchIcon with Search */}
        </div>
        <Button className="relative" size="icon" variant="ghost">
          <ShoppingCartIcon className="h-5 w-5" />
          <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-xs text-white">
            0
          </span>
          <span className="sr-only">Shopping Cart</span>
        </Button>
        {user ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={user.image || "/placeholder-user.jpg"} alt={user.name || "User"} />
                  <AvatarFallback>{user.name ? user.name.charAt(0) : "U"}</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuItem>
                <Link href="/account/dashboard" className="w-full">
                  My Account
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Link href="/orders" className="w-full">
                  My Orders
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Link href="/wishlist" className="w-full">
                  Wishlist
                </Link>
              </DropdownMenuItem>
              {user.type === "admin" && (
                <DropdownMenuItem>
                  <Link href="/admin" className="w-full">
                    Admin Dashboard
                  </Link>
                </DropdownMenuItem>
              )}
              {user.type === "vendor" && (
                <DropdownMenuItem>
                  <Link href="/vendor/dashboard" className="w-full">
                    Vendor Dashboard
                  </Link>
                </DropdownMenuItem>
              )}
              <DropdownMenuItem onClick={handleLogout}>Logout</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <Button size="sm" variant="ghost" asChild>
            <Link href="/auth/signin">
              <UserIcon className="h-5 w-5 mr-2" />
              Sign In
            </Link>
          </Button>
        )}
        <Sheet>
          <SheetTrigger asChild>
            <Button className="md:hidden bg-transparent" size="icon" variant="outline">
              <MenuIcon className="h-6 w-6" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <div className="flex flex-col gap-4 p-4">
              <Link className="font-medium hover:underline" href="/shop">
                Shop Now
              </Link>
              <Link className="font-medium hover:underline" href="/vendors">
                Vendors
              </Link>
              <Link className="font-medium hover:underline" href="/categories/nigerian-confectioneries">
                Confectioneries
              </Link>
              <Link className="font-medium hover:underline" href="/categories/crocheted-bags-purses">
                Bags & Purses
              </Link>
              <Link className="font-medium hover:underline" href="/categories/nigerian-clothing">
                Clothing
              </Link>
              <Link className="font-medium hover:underline" href="/categories/nigerian-accessories">
                Accessories
              </Link>
              <Link className="font-medium hover:underline" href="/about">
                About Us
              </Link>
              <Link className="font-medium hover:underline" href="/contact">
                Contact
              </Link>
              <Link className="font-medium hover:underline" href="/faq">
                FAQ
              </Link>
              <Link className="font-medium hover:underline" href="/returns">
                Returns & Exchange
              </Link>
              <Link className="font-medium hover:underline" href="/shipping">
                Shipping Information
              </Link>
              <Link className="font-medium hover:underline" href="/orders">
                My Orders
              </Link>
              <Link className="font-medium hover:underline" href="/privacy">
                Privacy Policy
              </Link>
              <Link className="font-medium hover:underline" href="/terms">
                Terms of Service
              </Link>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
