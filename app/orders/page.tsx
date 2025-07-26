"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Loader2, Package, Truck, CheckCircle, XCircle } from "lucide-react"
import Link from "next/link"
import { getUserSessionAction } from "@/actions/auth" // Assuming this action exists

interface Order {
  id: string
  date: string
  total: string
  status: "Pending" | "Processing" | "Shipped" | "Delivered" | "Cancelled"
  items: { name: string; quantity: number; price: string }[]
  trackingNumber?: string
}

export default function MyOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null) // Replace 'any' with actual user type

  useEffect(() => {
    const fetchOrdersAndUser = async () => {
      setLoading(true)
      const session = await getUserSessionAction()
      if (session.success && session.user) {
        setUser(session.user)
        // Simulate fetching orders for the logged-in user
        // In a real app, this would be a server action fetching from a database
        const mockOrders: Order[] = [
          {
            id: "KG1001",
            date: "2025-07-20",
            total: "₦45,000",
            status: "Delivered",
            items: [
              { name: "Hand-Knitted Scarf", quantity: 1, price: "₦15,000" },
              { name: "Crocheted Tote Bag", quantity: 1, price: "₦22,000" },
              { name: "Nigerian Chin Chin (Large)", quantity: 1, price: "₦8,000" },
            ],
            trackingNumber: "TRK123456789",
          },
          {
            id: "KG1002",
            date: "2025-07-22",
            total: "₦12,000",
            status: "Shipped",
            items: [
              { name: "Puff Puff Mix", quantity: 2, price: "₦1,800" },
              { name: "Beaded Necklace", quantity: 1, price: "₦8,000" },
            ],
            trackingNumber: "TRK987654321",
          },
          {
            id: "KG1003",
            date: "2025-07-24",
            total: "₦3,500",
            status: "Pending",
            items: [{ name: "Small Chin Chin Pack", quantity: 1, price: "₦3,500" }],
          },
        ]
        setOrders(mockOrders)
      } else {
        // Redirect to sign-in if not logged in
        // router.push("/auth/signin"); // Uncomment if you want to enforce login
      }
      setLoading(false)
    }
    fetchOrdersAndUser()
  }, [])

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-gray-500" />
        <span className="ml-2 text-lg">Loading orders...</span>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8 md:px-6 lg:py-12 text-center">
        <h1 className="text-3xl font-bold mb-4">Access Denied</h1>
        <p className="text-lg text-gray-600 mb-6">Please sign in to view your orders.</p>
        <Button asChild>
          <Link href="/auth/signin">Sign In</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 md:px-6 lg:py-12">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">My Orders</h1>
        <p className="mt-4 text-lg text-gray-600">View your complete order history and track your deliveries.</p>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-12">
          <Package className="mx-auto h-16 w-16 text-gray-400" />
          <h2 className="mt-4 text-2xl font-semibold text-gray-900">No Orders Yet</h2>
          <p className="mt-2 text-gray-600">It looks like you haven't placed any orders. Start shopping now!</p>
          <Button asChild className="mt-6">
            <Link href="/shop">Shop Now</Link>
          </Button>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <Card key={order.id}>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-xl font-semibold">Order #{order.id}</CardTitle>
                  <p className="text-sm text-gray-500">Placed on {order.date}</p>
                </div>
                <Badge
                  className={
                    order.status === "Delivered"
                      ? "bg-green-100 text-green-800"
                      : order.status === "Shipped"
                        ? "bg-blue-100 text-blue-800"
                        : order.status === "Cancelled"
                          ? "bg-red-100 text-red-800"
                          : "bg-yellow-100 text-yellow-800"
                  }
                >
                  {order.status === "Delivered" && <CheckCircle className="h-4 w-4 mr-1" />}
                  {order.status === "Shipped" && <Truck className="h-4 w-4 mr-1" />}
                  {order.status === "Cancelled" && <XCircle className="h-4 w-4 mr-1" />}
                  {order.status}
                </Badge>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h3 className="font-semibold mb-2">Order Details</h3>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Item</TableHead>
                          <TableHead className="text-right">Qty</TableHead>
                          <TableHead className="text-right">Price</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {order.items.map((item, itemIndex) => (
                          <TableRow key={itemIndex}>
                            <TableCell>{item.name}</TableCell>
                            <TableCell className="text-right">{item.quantity}</TableCell>
                            <TableCell className="text-right">{item.price}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                    <div className="mt-4 text-right text-lg font-bold">Total: {order.total}</div>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Shipping Information</h3>
                    <p className="text-sm text-gray-700">Status: {order.status}</p>
                    {order.trackingNumber && (
                      <p className="text-sm text-gray-700 mt-1">
                        Tracking Number:{" "}
                        <Link
                          href={`/orders/track?id=${order.trackingNumber}`}
                          className="text-blue-600 hover:underline"
                        >
                          {order.trackingNumber}
                        </Link>
                      </p>
                    )}
                    <p className="text-sm text-gray-700 mt-1">
                      Estimated Delivery: {order.status === "Delivered" ? order.date : "N/A"}
                    </p>
                    <Button size="sm" variant="outline" className="mt-4 bg-transparent" asChild>
                      <Link href={`/orders/track?id=${order.trackingNumber || order.id}`}>Track Order</Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
