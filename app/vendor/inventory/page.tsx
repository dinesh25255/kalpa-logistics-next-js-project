"use client";
import { useState } from "react";
import {
  Search,
  Filter,
  AlertTriangle,
  TrendingDown,
  Package,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const inventory = [
  {
    id: 1,
    product: "Wireless Headphones",
    sku: "WH-001",
    stock: 145,
    reserved: 12,
    available: 133,
    status: "in_stock",
  },
  {
    id: 2,
    product: "Smart Watch",
    sku: "SW-002",
    stock: 67,
    reserved: 8,
    available: 59,
    status: "in_stock",
  },
  {
    id: 3,
    product: "Laptop Stand",
    sku: "LS-003",
    stock: 12,
    reserved: 3,
    available: 9,
    status: "low_stock",
  },
  {
    id: 4,
    product: "USB-C Cable",
    sku: "UC-004",
    stock: 234,
    reserved: 45,
    available: 189,
    status: "in_stock",
  },
  {
    id: 5,
    product: "Desk Lamp",
    sku: "DL-005",
    stock: 0,
    reserved: 0,
    available: 0,
    status: "out_of_stock",
  },
];

const Inventory = () => {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Inventory Management</h1>
        <p className="text-muted-foreground">
          Track and manage your stock levels
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Products
            </CardTitle>
            <Package className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{inventory.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Low Stock Items
            </CardTitle>
            <TrendingDown className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {inventory.filter((i) => i.status === "low_stock").length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Out of Stock</CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {inventory.filter((i) => i.status === "out_of_stock").length}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search inventory..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>SKU</TableHead>
                <TableHead>Total Stock</TableHead>
                <TableHead>Reserved</TableHead>
                <TableHead>Available</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {inventory.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.product}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {item.sku}
                  </TableCell>
                  <TableCell>{item.stock}</TableCell>
                  <TableCell>{item.reserved}</TableCell>
                  <TableCell className="font-medium">
                    {item.available}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        item.status === "in_stock"
                          ? "default"
                          : item.status === "low_stock"
                          ? "secondary"
                          : "destructive"
                      }
                      className={
                        item.status === "low_stock"
                          ? "bg-warning hover:bg-warning/80"
                          : ""
                      }
                    >
                      {item.status === "in_stock"
                        ? "In Stock"
                        : item.status === "low_stock"
                        ? "Low Stock"
                        : "Out of Stock"}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default Inventory;
