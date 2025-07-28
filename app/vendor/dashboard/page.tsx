"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Package, ShoppingCart, DollarSign, TrendingUp, Plus, Eye, Edit, Truck, Star, X, Save, RefreshCw, BarChart3, Calendar, Users, Target } from "lucide-react"

export default function VendorDashboard() {
  const [vendorStats, setVendorStats] = useState({
    totalProducts: 28,
    totalOrders: 156,
    totalRevenue: 8450.3,
    averageRating: 4.8,
    pendingOrders: 5,
    lowStockItems: 3,
  })

  const [recentOrders, setRecentOrders] = useState([
    {
      id: "ORD-001",
      customer: "John Doe",
      product: "Artisan Dark Chocolate Truffles",
      amount: 24.99,
      status: "shipped",
      date: "2024-01-15",
      tracking: "TRK123456789",
    },
    {
      id: "ORD-002",
      customer: "Jane Smith",
      product: "Gourmet Milk Chocolate Box",
      amount: 34.99,
      status: "processing",
      date: "2024-01-15",
    },
  ])

  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Artisan Dark Chocolate Truffles",
      price: 24.99,
      stock: 45,
      status: "active",
      sales: 89,
      description: "Rich dark chocolate truffles made with premium cocoa",
      category: "Chocolate",
    },
    {
      id: 2,
      name: "Gourmet Milk Chocolate Box",
      price: 34.99,
      stock: 12,
      status: "active",
      sales: 67,
      description: "Collection of premium milk chocolate treats",
      category: "Chocolate",
    },
    {
      id: 3,
      name: "Rainbow Gummy Bears",
      price: 12.99,
      stock: 2,
      status: "low_stock",
      sales: 134,
      description: "Colorful fruity gummy bears",
      category: "Gummies",
    },
  ])

  const [shippingSettings, setShippingSettings] = useState({
    standardRate: 5.99,
    expressRate: 12.99,
    freeShippingThreshold: 50,
    processingTime: "1-2 business days",
    carrier: "UPS",
  })

  // Modal states
  const [showAddProduct, setShowAddProduct] = useState(false)
  const [showEditProduct, setShowEditProduct] = useState(false)
  const [showShipping, setShowShipping] = useState(false)
  const [showAnalytics, setShowAnalytics] = useState(false)
  const [showOrderDetails, setShowOrderDetails] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [selectedOrder, setSelectedOrder] = useState(null)

  // Form states
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    stock: "",
    description: "",
    category: "",
  })

  const [analytics] = useState({
    salesData: [
      { month: "Jan", sales: 1200, orders: 45 },
      { month: "Feb", sales: 1800, orders: 67 },
      { month: "Mar", sales: 2200, orders: 89 },
      { month: "Apr", sales: 1900, orders: 72 },
      { month: "May", sales: 2800, orders: 101 },
      { month: "Jun", sales: 3200, orders: 125 },
    ],
    topProducts: [
      { name: "Rainbow Gummy Bears", sales: 134 },
      { name: "Artisan Dark Chocolate Truffles", sales: 89 },
      { name: "Gourmet Milk Chocolate Box", sales: 67 },
    ],
    customerInsights: {
      totalCustomers: 342,
      returningCustomers: 156,
      averageOrderValue: 54.17,
    }
  })

  const handleAddProduct = () => {
    if (newProduct.name && newProduct.price && newProduct.stock) {
      const product = {
        id: products.length + 1,
        name: newProduct.name,
        price: parseFloat(newProduct.price),
        stock: parseInt(newProduct.stock),
        status: parseInt(newProduct.stock) < 5 ? "low_stock" : "active",
        sales: 0,
        description: newProduct.description,
        category: newProduct.category,
      }
      setProducts([...products, product])
      setVendorStats(prev => ({ ...prev, totalProducts: prev.totalProducts + 1 }))
      setNewProduct({ name: "", price: "", stock: "", description: "", category: "" })
      setShowAddProduct(false)
    }
  }

  const handleEditProduct = () => {
    if (selectedProduct) {
      setProducts(products.map(p => 
        p.id === selectedProduct.id 
          ? { ...selectedProduct, status: selectedProduct.stock < 5 ? "low_stock" : "active" }
          : p
      ))
      setShowEditProduct(false)
      setSelectedProduct(null)
    }
  }

  const handleUpdateShipping = () => {
    setShowShipping(false)
    // In a real app, this would save to backend
  }

  const updateOrderStatus = (orderId, newStatus) => {
    setRecentOrders(orders => 
      orders.map(order => 
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    )
  }

  const getStatusBadgeVariant = (status) => {
    switch (status) {
      case "shipped": return "default"
      case "processing": return "secondary"
      case "delivered": return "outline"
      case "cancelled": return "destructive"
      default: return "outline"
    }
  }

  return (
    <div className="container mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Vendor Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back, Sweet Creations! Manage your store and track your performance.
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Products</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{vendorStats.totalProducts}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-yellow-600">{vendorStats.lowStockItems}</span> low stock
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{vendorStats.totalOrders}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-blue-600">{vendorStats.pendingOrders}</span> pending
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${vendorStats.totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+12%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Rating</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{vendorStats.averageRating}</div>
            <p className="text-xs text-muted-foreground">Based on 342 reviews</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="products">Products</TabsTrigger>
          <TabsTrigger value="orders">Orders</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Orders */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Recent Orders</CardTitle>
                <Button variant="outline" size="sm" onClick={() => setShowOrderDetails(true)}>
                  View All
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentOrders.map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">{order.id}</p>
                        <p className="text-sm text-muted-foreground">{order.customer}</p>
                        <p className="text-sm text-muted-foreground">{order.product}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">${order.amount}</p>
                        <Badge variant={getStatusBadgeVariant(order.status)}>
                          {order.status}
                        </Badge>
                        {order.tracking && <p className="text-xs text-muted-foreground mt-1">{order.tracking}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full justify-start" onClick={() => setShowAddProduct(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add New Product
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent" onClick={() => setShowShipping(true)}>
                  <Truck className="h-4 w-4 mr-2" />
                  Update Shipping
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent" onClick={() => setShowAnalytics(true)}>
                  <TrendingUp className="h-4 w-4 mr-2" />
                  View Analytics
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="products" className="space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Your Products</CardTitle>
                <CardDescription>Manage your product inventory</CardDescription>
              </div>
              <Button onClick={() => setShowAddProduct(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Add Product
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {products.map((product) => (
                  <div key={product.id} className="flex items-center space-x-4 p-4 border rounded-lg">
                    <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
                      <Package className="h-8 w-8 text-gray-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{product.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        ${product.price} • {product.sales} sold
                      </p>
                      <div className="flex items-center space-x-2 mt-2">
                        <Badge variant={product.status === "active" ? "default" : "destructive"}>
                          {product.status === "low_stock" ? "Low Stock" : "Active"}
                        </Badge>
                        <span className="text-sm text-muted-foreground">Stock: {product.stock}</span>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => {
                          setSelectedProduct(product)
                          setShowEditProduct(true)
                        }}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="orders" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Order Management</CardTitle>
              <CardDescription>Track and manage your orders</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold">{order.id}</h3>
                        <Badge variant={getStatusBadgeVariant(order.status)}>
                          {order.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">Customer: {order.customer}</p>
                      <p className="text-sm text-muted-foreground">Product: {order.product}</p>
                      <p className="text-sm text-muted-foreground">Date: {order.date}</p>
                      <p className="font-medium">Amount: ${order.amount}</p>
                      {order.tracking && <p className="text-xs text-muted-foreground">Tracking: {order.tracking}</p>}
                    </div>
                    <div className="flex flex-col space-y-2">
                      <Select onValueChange={(value) => updateOrderStatus(order.id, value)}>
                        <SelectTrigger className="w-32">
                          <SelectValue placeholder="Update Status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="processing">Processing</SelectItem>
                          <SelectItem value="shipped">Shipped</SelectItem>
                          <SelectItem value="delivered">Delivered</SelectItem>
                          <SelectItem value="cancelled">Cancelled</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Sales Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analytics.salesData.map((data, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded">
                      <span className="font-medium">{data.month}</span>
                      <div className="text-right">
                        <p className="font-semibold">${data.sales}</p>
                        <p className="text-sm text-muted-foreground">{data.orders} orders</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Top Products</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analytics.topProducts.map((product, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded">
                      <span className="font-medium">{product.name}</span>
                      <Badge variant="outline">{product.sales} sold</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Customer Insights</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 border rounded">
                    <Users className="h-8 w-8 mx-auto mb-2 text-blue-600" />
                    <p className="text-2xl font-bold">{analytics.customerInsights.totalCustomers}</p>
                    <p className="text-sm text-muted-foreground">Total Customers</p>
                  </div>
                  <div className="text-center p-4 border rounded">
                    <RefreshCw className="h-8 w-8 mx-auto mb-2 text-green-600" />
                    <p className="text-2xl font-bold">{analytics.customerInsights.returningCustomers}</p>
                    <p className="text-sm text-muted-foreground">Returning Customers</p>
                  </div>
                  <div className="text-center p-4 border rounded">
                    <Target className="h-8 w-8 mx-auto mb-2 text-purple-600" />
                    <p className="text-2xl font-bold">${analytics.customerInsights.averageOrderValue}</p>
                    <p className="text-sm text-muted-foreground">Avg Order Value</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Store Settings</CardTitle>
              <CardDescription>Manage your store information and preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label htmlFor="storeName">Store Name</Label>
                <Input id="storeName" defaultValue="Sweet Creations" />
              </div>
              <div>
                <Label htmlFor="storeDescription">Store Description</Label>
                <Textarea id="storeDescription" defaultValue="Premium handcrafted chocolates and confections" />
              </div>
              <div>
                <Label htmlFor="contactEmail">Contact Email</Label>
                <Input id="contactEmail" type="email" defaultValue="contact@sweetcreations.com" />
              </div>
              <Button>Save Settings</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Add Product Modal */}
      <Dialog open={showAddProduct} onOpenChange={setShowAddProduct}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Product</DialogTitle>
            <DialogDescription>Create a new product for your store</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="productName">Product Name</Label>
              <Input
                id="productName"
                value={newProduct.name}
                onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                placeholder="Enter product name"
              />
            </div>
            <div>
              <Label htmlFor="productPrice">Price</Label>
              <Input
                id="productPrice"
                type="number"
                step="0.01"
                value={newProduct.price}
                onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                placeholder="0.00"
              />
            </div>
            <div>
              <Label htmlFor="productStock">Stock Quantity</Label>
              <Input
                id="productStock"
                type="number"
                value={newProduct.stock}
                onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                placeholder="0"
              />
            </div>
            <div>
              <Label htmlFor="productCategory">Category</Label>
              <Select onValueChange={(value) => setNewProduct({ ...newProduct, category: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Chocolate">Chocolate</SelectItem>
                  <SelectItem value="Gummies">Gummies</SelectItem>
                  <SelectItem value="Hard Candy">Hard Candy</SelectItem>
                  <SelectItem value="Baked Goods">Baked Goods</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="productDescription">Description</Label>
              <Textarea
                id="productDescription"
                value={newProduct.description}
                onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                placeholder="Product description"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddProduct(false)}>Cancel</Button>
            <Button onClick={handleAddProduct}>Add Product</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Product Modal */}
      <Dialog open={showEditProduct} onOpenChange={setShowEditProduct}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Product</DialogTitle>
            <DialogDescription>Update product information</DialogDescription>
          </DialogHeader>
          {selectedProduct && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="editProductName">Product Name</Label>
                <Input
                  id="editProductName"
                  value={selectedProduct.name}
                  onChange={(e) => setSelectedProduct({ ...selectedProduct, name: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="editProductPrice">Price</Label>
                <Input
                  id="editProductPrice"
                  type="number"
                  step="0.01"
                  value={selectedProduct.price}
                  onChange={(e) => setSelectedProduct({ ...selectedProduct, price: parseFloat(e.target.value) })}
                />
              </div>
              <div>
                <Label htmlFor="editProductStock">Stock Quantity</Label>
                <Input
                  id="editProductStock"
                  type="number"
                  value={selectedProduct.stock}
                  onChange={(e) => setSelectedProduct({ ...selectedProduct, stock: parseInt(e.target.value) })}
                />
              </div>
              <div>
                <Label htmlFor="editProductDescription">Description</Label>
                <Textarea
                  id="editProductDescription"
                  value={selectedProduct.description}
                  onChange={(e) => setSelectedProduct({ ...selectedProduct, description: e.target.value })}
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEditProduct(false)}>Cancel</Button>
            <Button onClick={handleEditProduct}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Shipping Settings Modal */}
      <Dialog open={showShipping} onOpenChange={setShowShipping}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Shipping Settings</DialogTitle>
            <DialogDescription>Update your shipping configuration</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="standardRate">Standard Shipping Rate</Label>
              <Input
                id="standardRate"
                type="number"
                step="0.01"
                value={shippingSettings.standardRate}
                onChange={(e) => setShippingSettings({ ...shippingSettings, standardRate: parseFloat(e.target.value) })}
              />
            </div>
            <div>
              <Label htmlFor="expressRate">Express Shipping Rate</Label>
              <Input
                id="expressRate"
                type="number"
                step="0.01"
                value={shippingSettings.expressRate}
                onChange={(e) => setShippingSettings({ ...shippingSettings, expressRate: parseFloat(e.target.value) })}
              />
            </div>
            <div>
              <Label htmlFor="freeThreshold">Free Shipping Threshold</Label>
              <Input
                id="freeThreshold"
                type="number"
                step="0.01"
                value={shippingSettings.freeShippingThreshold}
                onChange={(e) => setShippingSettings({ ...shippingSettings, freeShippingThreshold: parseFloat(e.target.value) })}
              />
            </div>
            <div>
              <Label htmlFor="processingTime">Processing Time</Label>
              <Input
                id="processingTime"
                value={shippingSettings.processingTime}
                onChange={(e) => setShippingSettings({ ...shippingSettings, processingTime: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="carrier">Preferred Carrier</Label>
              <Select onValueChange={(value) => setShippingSettings({ ...shippingSettings, carrier: value })}>
                <SelectTrigger>
                  <SelectValue placeholder={shippingSettings.carrier} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="UPS">UPS</SelectItem>
                  <SelectItem value="FedEx">FedEx</SelectItem>
                  <SelectItem value="USPS">USPS</SelectItem>
                  <SelectItem value="DHL">DHL</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowShipping(false)}>Cancel</Button>
            <Button onClick={handleUpdateShipping}>Update Settings</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
