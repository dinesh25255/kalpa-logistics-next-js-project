"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DollarSign,
  ShoppingCart,
  TrendingUp,
  Package,
  ArrowUpRight,
  ArrowDownRight,
  Users,
  AlertCircle,
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useGetVendorProfileQuery } from "@/store/api/vendorApi";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";

const stats = [
  {
    title: "Total Revenue",
    value: "$45,231.89",
    change: "+20.1%",
    trend: "up",
    icon: DollarSign,
    color: "text-success",
  },
  {
    title: "Total Orders",
    value: "2,345",
    change: "+15.3%",
    trend: "up",
    icon: ShoppingCart,
    color: "text-info",
  },
  {
    title: "Active Customers",
    value: "1,234",
    change: "+8.2%",
    trend: "up",
    icon: Users,
    color: "text-primary",
  },
  {
    title: "Conversion Rate",
    value: "3.24%",
    change: "-2.5%",
    trend: "down",
    icon: TrendingUp,
    color: "text-warning",
  },
  {
    title: "Products",
    value: "342",
    change: "+12",
    trend: "up",
    icon: Package,
    color: "text-primary",
  },
  {
    title: "Low Stock Items",
    value: "23",
    change: "+5",
    trend: "up",
    icon: AlertCircle,
    color: "text-destructive",
  },
];

const revenueData = [
  { month: "Jan", revenue: 4200, orders: 120 },
  { month: "Feb", revenue: 5100, orders: 145 },
  { month: "Mar", revenue: 4800, orders: 132 },
  { month: "Apr", revenue: 6200, orders: 178 },
  { month: "May", revenue: 5900, orders: 165 },
  { month: "Jun", revenue: 7100, orders: 198 },
];

const categoryData = [
  { name: "Electronics", value: 400 },
  { name: "Clothing", value: 300 },
  { name: "Books", value: 200 },
  { name: "Home & Garden", value: 278 },
  { name: "Sports", value: 189 },
];

const COLORS = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
  "hsl(var(--chart-5))",
];

const topProducts = [
  { name: "Wireless Headphones", sales: 234, revenue: "$23,400" },
  { name: "Smart Watch", sales: 189, revenue: "$18,900" },
  { name: "Laptop Stand", sales: 167, revenue: "$8,350" },
  { name: "USB-C Cable", sales: 145, revenue: "$2,900" },
  { name: "Desk Lamp", sales: 123, revenue: "$6,150" },
];

const recentOrders = [
  {
    id: "#ORD-001",
    customer: "John Doe",
    status: "completed",
    amount: "$125.00",
  },
  {
    id: "#ORD-002",
    customer: "Jane Smith",
    status: "pending",
    amount: "$89.50",
  },
  {
    id: "#ORD-003",
    customer: "Bob Johnson",
    status: "shipped",
    amount: "$234.00",
  },
  {
    id: "#ORD-004",
    customer: "Alice Brown",
    status: "processing",
    amount: "$156.75",
  },
  {
    id: "#ORD-005",
    customer: "Charlie Wilson",
    status: "completed",
    amount: "$299.99",
  },
];

const Dashboard = () => {
  // Fetch vendor profile on component mount
  const { data: vendorData, isLoading, error } = useGetVendorProfileQuery();
  const vendorProfile = useSelector((state: RootState) => state.vendor.profile);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          {isLoading
            ? "Fetching your store information..."
            : error
            ? "Unable to load store information"
            : `Welcome back, ${vendorProfile?.personalInfo?.name || "Vendor"}!`}
        </p>
        {vendorProfile?.status && (
          <span
            className={`inline-block mt-2 text-xs px-2 py-1 rounded-full capitalize font-medium ${
              vendorProfile.status === "active"
                ? "bg-success/10 text-success"
                : vendorProfile.status === "pending"
                ? "bg-warning/10 text-warning"
                : "bg-muted text-muted-foreground"
            }`}
          >
            Status: {vendorProfile.status}
          </span>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;
          const TrendIcon = stat.trend === "up" ? ArrowUpRight : ArrowDownRight;
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <Icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="flex items-center text-xs text-muted-foreground mt-1">
                  <TrendIcon
                    className={`h-3 w-3 mr-1 ${
                      stat.trend === "up" ? "text-success" : "text-destructive"
                    }`}
                  />
                  <span
                    className={
                      stat.trend === "up" ? "text-success" : "text-destructive"
                    }
                  >
                    {stat.change}
                  </span>
                  <span className="ml-1">from last month</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Revenue Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="5%"
                      stopColor="hsl(var(--primary))"
                      stopOpacity={0.3}
                    />
                    <stop
                      offset="95%"
                      stopColor="hsl(var(--primary))"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="month" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="hsl(var(--primary))"
                  fillOpacity={1}
                  fill="url(#colorRevenue)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Orders by Month</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="month" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip />
                <Bar
                  dataKey="orders"
                  fill="hsl(var(--chart-2))"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Products and Orders Row */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Top Selling Products</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <div
                  key={product.name}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                      #{index + 1}
                    </div>
                    <div>
                      <div className="font-medium">{product.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {product.sales} sales
                      </div>
                    </div>
                  </div>
                  <div className="font-semibold">{product.revenue}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between"
                >
                  <div>
                    <div className="font-medium">{order.id}</div>
                    <div className="text-xs text-muted-foreground">
                      {order.customer}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        order.status === "completed"
                          ? "bg-success/10 text-success"
                          : order.status === "pending"
                          ? "bg-warning/10 text-warning"
                          : order.status === "shipped"
                          ? "bg-info/10 text-info"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {order.status}
                    </span>
                    <div className="font-semibold">{order.amount}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Category Distribution */}
      <Card>
        <CardHeader>
          <CardTitle>Sales by Category</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) =>
                  `${name}: ${(percent * 100).toFixed(0)}%`
                }
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;
