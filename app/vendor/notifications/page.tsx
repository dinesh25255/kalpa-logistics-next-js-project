import {
  Bell,
  Package,
  ShoppingCart,
  AlertTriangle,
  CheckCircle,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const notifications = [
  {
    id: 1,
    type: "order",
    title: "New Order Received",
    message: "Order #ORD-123 has been placed by John Doe",
    time: "2 minutes ago",
    read: false,
    icon: ShoppingCart,
    color: "text-info",
  },
  {
    id: 2,
    type: "inventory",
    title: "Low Stock Alert",
    message: "Wireless Headphones stock is running low (5 remaining)",
    time: "1 hour ago",
    read: false,
    icon: AlertTriangle,
    color: "text-warning",
  },
  {
    id: 3,
    type: "shipment",
    title: "Shipment Delivered",
    message: "Order #ORD-115 has been successfully delivered",
    time: "3 hours ago",
    read: true,
    icon: CheckCircle,
    color: "text-success",
  },
  {
    id: 4,
    type: "product",
    title: "Product Approved",
    message: "Your new product 'Smart Watch Pro' has been approved",
    time: "5 hours ago",
    read: true,
    icon: Package,
    color: "text-primary",
  },
  {
    id: 5,
    type: "inventory",
    title: "Stock Replenished",
    message: "USB-C Cable inventory updated (+200 units)",
    time: "1 day ago",
    read: true,
    icon: Package,
    color: "text-success",
  },
];

const Notifications = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Notifications</h1>
          <p className="text-muted-foreground">
            Stay updated with your store activities
          </p>
        </div>
        <Button variant="outline">Mark All as Read</Button>
      </div>

      <div className="space-y-3">
        {notifications.map((notification) => {
          const Icon = notification.icon;
          return (
            <Card
              key={notification.id}
              className={notification.read ? "opacity-60" : ""}
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <div
                    className={`p-2 rounded-lg bg-muted ${notification.color}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-medium">{notification.title}</h3>
                        <p className="text-sm text-muted-foreground">
                          {notification.message}
                        </p>
                      </div>
                      {!notification.read && (
                        <Badge variant="default" className="ml-2">
                          New
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {notification.time}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
export default Notifications;
