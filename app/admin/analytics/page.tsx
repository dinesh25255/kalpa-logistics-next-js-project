import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import {
  Download,
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingCart,
  Users,
  Package,
} from "lucide-react";
import { StatsCard } from "@/components/shared/admin/StatsCard";

const Analytics = () => {
  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Analytics & Insights</h1>
          <p className="text-muted-foreground">
            Platform-wide performance metrics
          </p>
        </div>
        <div className="flex gap-2">
          <Select defaultValue="7d">
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="ytd">Year to date</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Revenue"
          value="$125,430"
          change="+15.2%"
          icon={DollarSign}
          trend="up"
        />
        <StatsCard
          title="Total Orders"
          value="1,234"
          change="+12.5%"
          icon={ShoppingCart}
          trend="up"
        />
        <StatsCard
          title="Active Customers"
          value="8,945"
          change="+8.1%"
          icon={Users}
          trend="up"
        />
        <StatsCard
          title="Products Sold"
          value="3,456"
          change="-2.4%"
          icon={Package}
          trend="down"
        />
      </div>

      <Tabs defaultValue="revenue" className="space-y-6">
        <TabsList>
          <TabsTrigger value="revenue">Revenue</TabsTrigger>
          <TabsTrigger value="orders">Orders</TabsTrigger>
          <TabsTrigger value="vendors">Vendors</TabsTrigger>
          <TabsTrigger value="categories">Categories</TabsTrigger>
        </TabsList>

        <TabsContent value="revenue" className="space-y-6">
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">
                  Platform Revenue
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">$125,430</div>
                <p className="text-xs flex items-center gap-1 text-green-600">
                  <TrendingUp className="h-3 w-3" />
                  +15.2% from last period
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">
                  Commission Earned
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">$18,765</div>
                <p className="text-xs flex items-center gap-1 text-green-600">
                  <TrendingUp className="h-3 w-3" />
                  +18.5% from last period
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">
                  Vendor Earnings
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">$106,665</div>
                <p className="text-xs  flex items-center gap-1 text-green-600">
                  <TrendingUp className="h-3 w-3" />
                  +14.8% from last period
                </p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Revenue Trend</CardTitle>
            </CardHeader>
            <CardContent className="h-80 flex items-center justify-center text-muted-foreground">
              Revenue chart visualization would go here
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="orders" className="space-y-6">
          <div className="grid gap-4 md:grid-cols-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">
                  Total Orders
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1,234</div>
                <p className="text-xs text-muted-foreground">This period</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">
                  Avg. Order Value
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">$101.63</div>
                <p className="text-xs text-muted-foreground">Per order</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">
                  Refund Rate
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">2.3%</div>
                <p className="text-xs  flex items-center gap-1 text-red-600">
                  <TrendingDown className="h-3 w-3" />
                  -0.5% improvement
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">
                  Completion Rate
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">97.7%</div>
                <p className="text-xs text-muted-foreground">
                  Successfully completed
                </p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Order Status Distribution</CardTitle>
            </CardHeader>
            <CardContent className="h-80 flex items-center justify-center text-muted-foreground">
              Order status chart would go here
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="vendors" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Top Performing Vendors</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    name: "Tech Store",
                    revenue: "$45,230",
                    orders: 234,
                    growth: "+22%",
                  },
                  {
                    name: "Fashion Hub",
                    revenue: "$38,920",
                    orders: 198,
                    growth: "+18%",
                  },
                  {
                    name: "Home Essentials",
                    revenue: "$32,450",
                    orders: 167,
                    growth: "+15%",
                  },
                  {
                    name: "Beauty Products",
                    revenue: "$28,100",
                    orders: 145,
                    growth: "+12%",
                  },
                ].map((vendor, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-4 border rounded-lg"
                  >
                    <div>
                      <div className="font-medium">{vendor.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {vendor.orders} orders
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold">{vendor.revenue}</div>
                      <div className="text-sm text-green-600">
                        {vendor.growth}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="categories" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Category Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    name: "Electronics",
                    revenue: "$52,340",
                    products: 150,
                    growth: "+25%",
                  },
                  {
                    name: "Fashion",
                    revenue: "$48,920",
                    products: 280,
                    growth: "+20%",
                  },
                  {
                    name: "Home & Living",
                    revenue: "$24,170",
                    products: 95,
                    growth: "+12%",
                  },
                ].map((category, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-4 border rounded-lg"
                  >
                    <div>
                      <div className="font-medium">{category.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {category.products} products
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold">{category.revenue}</div>
                      <div className="text-sm text-green-600">
                        {category.growth}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Analytics;
