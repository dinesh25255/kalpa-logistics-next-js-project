"use client";
import {
  ArrowLeft,
  Edit,
  Trash,
  Package,
  DollarSign,
  TrendingUp,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useParams, useRouter } from "next/navigation";

export default function ProductDetails() {
  const { id } = useParams();
  const router = useRouter();

  // Mock data
  const product = {
    id: id,
    name: "Wireless Headphones",
    sku: "WH-001",
    category: "Electronics",
    price: 99.99,
    comparePrice: 129.99,
    stock: 145,
    lowStockThreshold: 20,
    description:
      "Premium wireless headphones with active noise cancellation and 30-hour battery life.",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    variants: [
      { id: 1, name: "Black", sku: "WH-001-BLK", stock: 75, price: 99.99 },
      { id: 2, name: "White", sku: "WH-001-WHT", stock: 50, price: 99.99 },
      { id: 3, name: "Silver", sku: "WH-001-SLV", stock: 20, price: 104.99 },
    ],
    reviews: {
      average: 4.5,
      count: 234,
    },
    sales: {
      total: 1250,
      revenue: 124875,
    },
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.push("/vendor/products")}
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold">{product.name}</h1>
            <p className="text-muted-foreground">SKU: {product.sku}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => router.push(`/vendor/products/edit/${id}`)}
          >
            <Edit className="h-4 w-4 mr-2" />
            Edit
          </Button>
          <Button variant="destructive">
            <Trash className="h-4 w-4 mr-2" />
            Delete
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardContent className="p-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full rounded-lg object-cover"
                  />
                </div>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">Description</h3>
                    <p className="text-muted-foreground">
                      {product.description}
                    </p>
                  </div>
                  <Separator />
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Category</span>
                      <Badge>{product.category}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Price</span>
                      <span className="font-semibold">${product.price}</span>
                    </div>
                    {product.comparePrice > product.price && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          Compare Price
                        </span>
                        <span className="line-through text-muted-foreground">
                          ${product.comparePrice}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Stock</span>
                      <span className="font-semibold">
                        {product.stock} units
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="variants">
            <TabsList>
              <TabsTrigger value="variants">Variants</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>
            <TabsContent value="variants" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle>Product Variants</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {product.variants.map((variant) => (
                      <div
                        key={variant.id}
                        className="flex items-center justify-between p-3 border rounded-lg"
                      >
                        <div>
                          <div className="font-medium">{variant.name}</div>
                          <div className="text-sm text-muted-foreground">
                            SKU: {variant.sku}
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <div className="font-semibold">
                              ${variant.price}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {variant.stock} in stock
                            </div>
                          </div>
                          <Badge
                            variant={
                              variant.stock > 30
                                ? "default"
                                : variant.stock > 0
                                ? "secondary"
                                : "destructive"
                            }
                          >
                            {variant.stock > 30
                              ? "In Stock"
                              : variant.stock > 0
                              ? "Low Stock"
                              : "Out of Stock"}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="analytics" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle>Product Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          <Package className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground">
                            Total Sales
                          </div>
                          <div className="text-2xl font-bold">
                            {product.sales.total}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-success/10 rounded-lg">
                          <DollarSign className="h-5 w-5 text-success" />
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground">
                            Revenue
                          </div>
                          <div className="text-2xl font-bold">
                            ${product.sales.revenue.toLocaleString()}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-warning/10 rounded-lg">
                          <Star className="h-5 w-5 text-warning" />
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground">
                            Average Rating
                          </div>
                          <div className="text-2xl font-bold">
                            {product.reviews.average} / 5
                          </div>
                        </div>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {product.reviews.count} reviews
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Quick Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Status</span>
                <Badge variant="default">Active</Badge>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Views</span>
                <span className="font-semibold">12,543</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Conversion</span>
                <div className="flex items-center gap-1">
                  <TrendingUp className="h-3 w-3 text-success" />
                  <span className="font-semibold">9.8%</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Return Rate</span>
                <span className="font-semibold">1.2%</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
