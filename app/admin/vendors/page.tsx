import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Plus, MoreVertical, Store, Mail, Phone } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const vendors = [
  {
    id: 1,
    name: "Tech Solutions Inc",
    email: "contact@techsolutions.com",
    phone: "+1 234 567 8900",
    products: 145,
    revenue: "$85,420",
    status: "active",
    joinDate: "Jan 15, 2024",
  },
  {
    id: 2,
    name: "Fashion Forward",
    email: "info@fashionforward.com",
    phone: "+1 234 567 8901",
    products: 89,
    revenue: "$52,100",
    status: "active",
    joinDate: "Feb 3, 2024",
  },
  {
    id: 3,
    name: "Home Essentials",
    email: "support@homeessentials.com",
    phone: "+1 234 567 8902",
    products: 67,
    revenue: "$38,900",
    status: "pending",
    joinDate: "Mar 10, 2024",
  },
  {
    id: 4,
    name: "Sports Pro",
    email: "hello@sportspro.com",
    phone: "+1 234 567 8903",
    products: 112,
    revenue: "$64,300",
    status: "active",
    joinDate: "Jan 28, 2024",
  },
];

const Vendors = () => {
  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold">Vendors</h1>
          <p className="text-muted-foreground mt-1">
            Manage vendor accounts and approvals
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Add Vendor
        </Button>
      </div>

      <Card>
        <CardHeader className="border-b border-border">
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search vendors..."
                className="pl-10"
              />
            </div>
            <Button variant="outline">Filters</Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-border">
            {vendors.map((vendor) => (
              <div
                key={vendor.id}
                className="p-6 hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="h-12 w-12 rounded-lg bg-primary flex items-center justify-center shrink-0">
                      <Store className="h-6 w-6 text-white" />
                    </div>
                    <div className="space-y-3 flex-1 min-w-0">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-lg">
                            {vendor.name}
                          </h3>
                          <Badge
                            variant={
                              vendor.status === "active"
                                ? "default"
                                : "secondary"
                            }
                            className={
                              vendor.status === "active" ? "bg-success" : ""
                            }
                          >
                            {vendor.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Joined {vendor.joinDate}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Mail className="h-4 w-4" />
                          {vendor.email}
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Phone className="h-4 w-4" />
                          {vendor.phone}
                        </div>
                      </div>

                      <div className="flex gap-6">
                        <div>
                          <p className="text-sm text-muted-foreground">
                            Products
                          </p>
                          <p className="text-lg font-semibold">
                            {vendor.products}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">
                            Revenue
                          </p>
                          <p className="text-lg font-semibold">
                            {vendor.revenue}
                          </p>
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
                      <DropdownMenuItem>Edit Vendor</DropdownMenuItem>
                      <DropdownMenuItem>View Products</DropdownMenuItem>
                      <DropdownMenuItem>View Orders</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
                        Suspend Vendor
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

export default Vendors;
