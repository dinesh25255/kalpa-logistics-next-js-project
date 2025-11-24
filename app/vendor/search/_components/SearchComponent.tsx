"use client";
import { Search, Package, ShoppingCart, Users, FileText } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useRouter, useSearchParams } from "next/navigation";

const mockResults = {
  products: [
    { id: 1, name: "Wireless Headphones", sku: "WH-001", type: "product" },
    { id: 2, name: "Smart Watch", sku: "SW-002", type: "product" },
  ],
  orders: [
    { id: "#ORD-001", customer: "John Doe", total: "$125.00", type: "order" },
    { id: "#ORD-002", customer: "Jane Smith", total: "$89.50", type: "order" },
  ],
  customers: [
    { id: 1, name: "John Doe", email: "john@example.com", type: "customer" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", type: "customer" },
  ],
};

const GlobalSearch = () => {
  const router = useRouter();
  const searchParam = useSearchParams();
  const query = searchParam.get("search");

  const handleResultClick = (type: string, id: string | number) => {
    if (type === "product") router.push(`/vendor/products/view/${id}`);
    else if (type === "order") router.push(`/vendor/orders`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Search results</h1>
        <p className="text-muted-foreground">
          Search across products, orders, and customers
        </p>
      </div>

      {query && (
        <div className="space-y-6">
          {/* Products */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Package className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold">Products</h2>
              <Badge variant="secondary">{mockResults.products.length}</Badge>
            </div>
            <div className="space-y-2">
              {mockResults.products.map((product) => (
                <Card
                  key={product.id}
                  className="cursor-pointer hover:bg-accent transition-colors"
                  onClick={() => handleResultClick(product.type, product.id)}
                >
                  <CardContent className="p-4 flex items-center justify-between">
                    <div>
                      <div className="font-medium">{product.name}</div>
                      <div className="text-sm text-muted-foreground">
                        SKU: {product.sku}
                      </div>
                    </div>
                    <Badge>Product</Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Orders */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <ShoppingCart className="h-5 w-5 text-info" />
              <h2 className="text-lg font-semibold">Orders</h2>
              <Badge variant="secondary">{mockResults.orders.length}</Badge>
            </div>
            <div className="space-y-2">
              {mockResults.orders.map((order) => (
                <Card
                  key={order.id}
                  className="cursor-pointer hover:bg-accent transition-colors"
                  onClick={() => handleResultClick(order.type, order.id)}
                >
                  <CardContent className="p-4 flex items-center justify-between">
                    <div>
                      <div className="font-medium">{order.id}</div>
                      <div className="text-sm text-muted-foreground">
                        {order.customer}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-semibold">{order.total}</span>
                      <Badge variant="secondary">Order</Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Customers */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Users className="h-5 w-5 text-warning" />
              <h2 className="text-lg font-semibold">Customers</h2>
              <Badge variant="secondary">{mockResults.customers.length}</Badge>
            </div>
            <div className="space-y-2">
              {mockResults.customers.map((customer) => (
                <Card
                  key={customer.id}
                  className="cursor-pointer hover:bg-accent transition-colors"
                >
                  <CardContent className="p-4 flex items-center justify-between">
                    <div>
                      <div className="font-medium">{customer.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {customer.email}
                      </div>
                    </div>
                    <Badge variant="outline">Customer</Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default GlobalSearch;
