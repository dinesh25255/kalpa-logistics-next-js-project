import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Plus, MoreVertical } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const products = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    sku: "WBH-001",
    category: "Electronics",
    vendor: "Tech Solutions Inc",
    price: "$79.99",
    stock: 145,
    status: "active",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&h=100&fit=crop",
  },
  {
    id: 2,
    name: "Premium Cotton T-Shirt",
    sku: "PCT-002",
    category: "Fashion",
    vendor: "Fashion Forward",
    price: "$29.99",
    stock: 234,
    status: "active",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=100&h=100&fit=crop",
  },
  {
    id: 3,
    name: "Ceramic Coffee Mug Set",
    sku: "CCM-003",
    category: "Home & Garden",
    vendor: "Home Essentials",
    price: "$24.99",
    stock: 12,
    status: "low-stock",
    image:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=100&h=100&fit=crop",
  },
  {
    id: 4,
    name: "Yoga Mat Pro",
    sku: "YMP-004",
    category: "Sports",
    vendor: "Sports Pro",
    price: "$49.99",
    stock: 0,
    status: "out-of-stock",
    image:
      "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=100&h=100&fit=crop",
  },
];

const Products = () => {
  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold">Products</h1>
          <p className="text-muted-foreground mt-1">
            Manage product catalog across all vendors
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Add Product
        </Button>
      </div>

      <Card>
        <CardHeader className="border-b border-border">
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search products..."
                className="pl-10"
              />
            </div>
            <Button variant="outline">Category</Button>
            <Button variant="outline">Status</Button>
            <Button variant="outline">Vendor</Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-border">
            {products.map((product) => (
              <div
                key={product.id}
                className="p-6 hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-16 w-16 rounded-lg object-cover shrink-0"
                    />
                    <div className="space-y-3 flex-1 min-w-0">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-lg">
                            {product.name}
                          </h3>
                          <Badge
                            variant="secondary"
                            className={
                              product.status === "active"
                                ? "bg-success/10 text-success"
                                : product.status === "low-stock"
                                ? "bg-warning/10 text-warning"
                                : "bg-destructive/10 text-destructive"
                            }
                          >
                            {product.status.replace("-", " ")}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          SKU: {product.sku} • {product.category}
                        </p>
                      </div>

                      <div className="flex gap-6 text-sm">
                        <div>
                          <p className="text-muted-foreground">Vendor</p>
                          <p className="font-medium">{product.vendor}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Price</p>
                          <p className="font-semibold text-lg">
                            {product.price}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Stock</p>
                          <p className="font-semibold">{product.stock} units</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>View Details</DropdownMenuItem>
                      <DropdownMenuItem>Edit Product</DropdownMenuItem>
                      <DropdownMenuItem>Duplicate</DropdownMenuItem>
                      <DropdownMenuItem>View Variants</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
                        Delete Product
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Products;
