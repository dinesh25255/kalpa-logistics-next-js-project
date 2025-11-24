"use client";
import { useState } from "react";
import { Search, Filter, Truck, Package, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const shipments = [
  {
    id: "SHIP-001",
    orderId: "#ORD-001",
    customer: "John Doe",
    carrier: "FedEx",
    trackingId: "FX123456789",
    status: "delivered",
    destination: "New York, NY",
    date: "2024-01-15",
  },
  {
    id: "SHIP-002",
    orderId: "#ORD-003",
    customer: "Bob Johnson",
    carrier: "UPS",
    trackingId: "1Z999AA10123456784",
    status: "in_transit",
    destination: "Los Angeles, CA",
    date: "2024-01-14",
  },
  {
    id: "SHIP-003",
    orderId: "#ORD-004",
    customer: "Alice Brown",
    carrier: "USPS",
    trackingId: "9400111899562838950554",
    status: "pending",
    destination: "Chicago, IL",
    date: "2024-01-14",
  },
  {
    id: "SHIP-004",
    orderId: "#ORD-005",
    customer: "Charlie Wilson",
    carrier: "DHL",
    trackingId: "JD012345678901234567",
    status: "delivered",
    destination: "Miami, FL",
    date: "2024-01-13",
  },
];

const Shipments = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Shipments</h1>
          <p className="text-muted-foreground">Track and manage shipments</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <span className="text-sm font-medium">Pending</span>
            <Package className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <span className="text-sm font-medium">In Transit</span>
            <Truck className="h-4 w-4 text-info" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">45</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <span className="text-sm font-medium">Delivered</span>
            <CheckCircle className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">234</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search shipments..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Shipments</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="in_transit">In Transit</SelectItem>
                <SelectItem value="delivered">Delivered</SelectItem>
              </SelectContent>
            </Select>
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
                <TableHead>Shipment ID</TableHead>
                <TableHead>Order ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Carrier</TableHead>
                <TableHead>Tracking ID</TableHead>
                <TableHead>Destination</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {shipments.map((shipment) => (
                <TableRow key={shipment.id}>
                  <TableCell className="font-medium">{shipment.id}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {shipment.orderId}
                  </TableCell>
                  <TableCell>{shipment.customer}</TableCell>
                  <TableCell>{shipment.carrier}</TableCell>
                  <TableCell className="font-mono text-xs">
                    {shipment.trackingId}
                  </TableCell>
                  <TableCell>{shipment.destination}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {shipment.date}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        shipment.status === "delivered"
                          ? "default"
                          : shipment.status === "in_transit"
                          ? "secondary"
                          : "outline"
                      }
                      className={
                        shipment.status === "delivered"
                          ? "bg-success hover:bg-success/80"
                          : shipment.status === "in_transit"
                          ? "bg-info hover:bg-info/80"
                          : ""
                      }
                    >
                      {shipment.status.replace("_", " ")}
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

export default Shipments;
