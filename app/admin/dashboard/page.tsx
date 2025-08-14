"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Users,
  ShoppingBag,
  DollarSign,
  TrendingUp,
  BarChart3,
  Package,
  UserCheck,
  AlertTriangle,
  LogOut,
  CheckCircle,
  XCircle,
} from "lucide-react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { useToast } from "@/hooks/use-toast"
import {
  getAdminStats,
  getRecentActivity,
  getPendingVendors,
  approveVendor,
  getAllUsers,
  getAllOrders,
  type AdminStats,
  type RecentActivity,
  type PendingVendor,
  type AdminUser,
  type AdminOrder,
} from "@/lib/database/admin"

export default function AdminDashboard() {
  const [isLoading, setIsLoading] = useState(true)
  const [stats, setStats] = useState<AdminStats | null>(null)
  const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([])
  const [pendingVendors, setPendingVendors] = useState<PendingVendor[]>([])
  const [users, setUsers] = useState<AdminUser[]>([])
  const [orders, setOrders] = useState<AdminOrder[]>([])
  const router = useRouter()
  const { toast } = useToast()

  useEffect(() => {
    const adminSession = localStorage.getItem("adminSession")
    if (!adminSession) {
      toast({
        title: "Access Denied",
        description: "Please authenticate to access the admin dashboard.",
        variant: "destructive",
      })
      router.push("/admin/key-login")
      return
    }

    const session = JSON.parse(adminSession)
    if (!session.authenticated) {
      router.push("/admin/key-login")
      return
    }

    loadDashboardData()
  }, [router, toast])

  const loadDashboardData = async () => {
    setIsLoading(true)
    try {
      const [statsData, activityData, vendorsData, usersData, ordersData] = await Promise.all([
        getAdminStats(),
        getRecentActivity(),
        getPendingVendors(),
        getAllUsers(20),
        getAllOrders(20),
      ])

      setStats(statsData)
      setRecentActivity(activityData)
      setPendingVendors(vendorsData)
      setUsers(usersData.users)
      setOrders(ordersData.orders)
    } catch (error) {
      console.error("Error loading dashboard data:", error)
      toast({
        title: "Error",
        description: "Failed to load dashboard data. Please refresh the page.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleApproveVendor = async (vendorId: number) => {
    try {
      const success = await approveVendor(vendorId)
      if (success) {
        toast({
          title: "Vendor Approved",
          description: "The vendor application has been approved successfully.",
        })
        // Refresh data
        loadDashboardData()
      } else {
        toast({
          title: "Error",
          description: "Failed to approve vendor. Please try again.",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Error approving vendor:", error)
      toast({
        title: "Error",
        description: "An error occurred while approving the vendor.",
        variant: "destructive",
      })
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("adminSession")
    toast({
      title: "Signed Out",
      description: "You have been successfully signed out.",
    })
    router.push("/")
  }

  if (isLoading || !stats) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p>Loading admin dashboard...</p>
        </div>
      </div>
    )
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge variant="outline">Pending</Badge>
      case "completed":
        return <Badge className="bg-green-100 text-green-800">Completed</Badge>
      case "scheduled":
        return <Badge className="bg-blue-100 text-blue-800">Scheduled</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-gray-600">KNITTED_GOURMET Administration</p>
            </div>
            <div className="flex items-center gap-4">
              <Badge className="bg-green-100 text-green-800">Administrator</Badge>
              <Button variant="outline" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.totalUsers.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">+{stats.growthRate}% from last month</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
                <ShoppingBag className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.totalOrders.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">Orders today: {stats.ordersToday}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₦{stats.totalRevenue.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">+{stats.growthRate}% from last month</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Pending Vendors</CardTitle>
                <AlertTriangle className="h-4 w-4 text-orange-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">{stats.pendingVendors}</div>
                <p className="text-xs text-muted-foreground">Requires review</p>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Tabs */}
          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="users">Users</TabsTrigger>
              <TabsTrigger value="vendors">Vendors</TabsTrigger>
              <TabsTrigger value="orders">Orders</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5" />
                      Recent Activity
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentActivity.map((activity) => (
                        <div key={activity.id} className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">{activity.title}</p>
                            <p className="text-sm text-muted-foreground">{activity.description}</p>
                          </div>
                          {getStatusBadge(activity.status)}
                        </div>
                      ))}
                      {recentActivity.length === 0 && (
                        <p className="text-muted-foreground text-center py-4">No recent activity</p>
                      )}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5" />
                      Quick Stats
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Pending Vendor Applications</span>
                        <Badge variant="outline">{stats.pendingVendors}</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Active Vendors</span>
                        <Badge className="bg-green-100 text-green-800">{stats.activeVendors}</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Total Products</span>
                        <Badge className="bg-blue-100 text-blue-800">{stats.totalProducts}</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Orders Today</span>
                        <Badge className="bg-yellow-100 text-yellow-800">{stats.ordersToday}</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Users Tab */}
            <TabsContent value="users" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    User Management
                  </CardTitle>
                  <CardDescription>Manage customer accounts and user permissions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {users.map((user) => (
                      <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <p className="font-medium">
                            {user.first_name} {user.last_name}
                          </p>
                          <p className="text-sm text-muted-foreground">{user.email}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant={user.role === "admin" ? "default" : "secondary"}>{user.role}</Badge>
                            {user.is_verified && <Badge className="bg-green-100 text-green-800">Verified</Badge>}
                          </div>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Joined {new Date(user.created_at).toLocaleDateString()}
                        </div>
                      </div>
                    ))}
                    {users.length === 0 && <p className="text-muted-foreground text-center py-8">No users found</p>}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Vendors Tab */}
            <TabsContent value="vendors" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <UserCheck className="h-5 w-5" />
                    Pending Vendor Applications
                  </CardTitle>
                  <CardDescription>Review and approve vendor applications</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {pendingVendors.map((vendor) => (
                      <div key={vendor.id} className="p-4 border rounded-lg">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className="font-medium">{vendor.business_name}</h3>
                            <p className="text-sm text-muted-foreground mb-2">
                              {vendor.users.first_name} {vendor.users.last_name} - {vendor.users.email}
                            </p>
                            {vendor.business_description && (
                              <p className="text-sm mb-2">{vendor.business_description}</p>
                            )}
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              {vendor.state && (
                                <span>
                                  📍 {vendor.city}, {vendor.state}
                                </span>
                              )}
                              {vendor.business_phone && <span>📞 {vendor.business_phone}</span>}
                            </div>
                            {(vendor.cac_number || vendor.tin_number) && (
                              <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                                {vendor.cac_number && <span>CAC: {vendor.cac_number}</span>}
                                {vendor.tin_number && <span>TIN: {vendor.tin_number}</span>}
                              </div>
                            )}
                          </div>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              onClick={() => handleApproveVendor(vendor.id)}
                              className="bg-green-600 hover:bg-green-700"
                            >
                              <CheckCircle className="h-4 w-4 mr-1" />
                              Approve
                            </Button>
                            <Button size="sm" variant="outline">
                              <XCircle className="h-4 w-4 mr-1" />
                              Reject
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                    {pendingVendors.length === 0 && (
                      <p className="text-muted-foreground text-center py-8">No pending vendor applications</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Orders Tab */}
            <TabsContent value="orders" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Package className="h-5 w-5" />
                    Recent Orders
                  </CardTitle>
                  <CardDescription>Monitor and manage customer orders</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <div key={order.id} className="p-4 border rounded-lg">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-medium">Order #{order.order_number}</h3>
                            <p className="text-sm text-muted-foreground">
                              {order.users.first_name} {order.users.last_name} - {order.users.email}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {order.order_items.length} items - ₦{order.total_amount_naira.toLocaleString()}
                            </p>
                          </div>
                          <div className="text-right">
                            <Badge
                              variant={order.status === "delivered" ? "default" : "outline"}
                              className={order.status === "delivered" ? "bg-green-100 text-green-800" : ""}
                            >
                              {order.status}
                            </Badge>
                            <p className="text-sm text-muted-foreground mt-1">
                              {new Date(order.created_at).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                    {orders.length === 0 && <p className="text-muted-foreground text-center py-8">No orders found</p>}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  )
}
