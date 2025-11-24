import {
  Activity as ActivityIcon,
  User,
  Package,
  ShoppingCart,
  Settings as SettingsIcon,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

const activities = [
  {
    id: 1,
    type: "order",
    user: "System",
    action: "Order #ORD-123 was created",
    time: "2 minutes ago",
    icon: ShoppingCart,
  },
  {
    id: 2,
    type: "product",
    user: "Sarah Johnson",
    action: "Updated product 'Wireless Headphones'",
    time: "15 minutes ago",
    icon: Package,
  },
  {
    id: 3,
    type: "user",
    user: "Mike Chen",
    action: "Logged in to the dashboard",
    time: "1 hour ago",
    icon: User,
  },
  {
    id: 4,
    type: "settings",
    user: "Sarah Johnson",
    action: "Changed notification settings",
    time: "2 hours ago",
    icon: SettingsIcon,
  },
  {
    id: 5,
    type: "order",
    user: "System",
    action: "Order #ORD-122 was shipped",
    time: "3 hours ago",
    icon: ShoppingCart,
  },
  {
    id: 6,
    type: "product",
    user: "Emily Davis",
    action: "Added new product 'Smart Watch Pro'",
    time: "5 hours ago",
    icon: Package,
  },
  {
    id: 7,
    type: "user",
    user: "Tom Wilson",
    action: "Updated profile information",
    time: "1 day ago",
    icon: User,
  },
  {
    id: 8,
    type: "order",
    user: "System",
    action: "Order #ORD-121 was delivered",
    time: "1 day ago",
    icon: ShoppingCart,
  },
];

const Activity = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Activity Logs</h1>
        <p className="text-muted-foreground">
          Track all activities and changes in your store
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Activities
            </CardTitle>
            <ActivityIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activities.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">
              {activities.filter((a) => a.type === "order").length}
            </div>
            <p className="text-xs text-muted-foreground">Order Activities</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">
              {activities.filter((a) => a.type === "product").length}
            </div>
            <p className="text-xs text-muted-foreground">Product Changes</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">
              {activities.filter((a) => a.type === "user").length}
            </div>
            <p className="text-xs text-muted-foreground">User Actions</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[600px] pr-4">
            <div className="space-y-4">
              {activities.map((activity) => {
                const Icon = activity.icon;
                return (
                  <div
                    key={activity.id}
                    className="flex items-start gap-4 border-b pb-4 last:border-0"
                  >
                    <div className="p-2 rounded-lg bg-muted">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium">{activity.action}</p>
                        <Badge variant="outline" className="text-xs">
                          {activity.type}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{activity.user}</span>
                        <span>•</span>
                        <span>{activity.time}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
};

export default Activity;
