"use client";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Warehouse,
  Truck,
  Star,
  FileText,
  Store,
  Settings,
  MessageSquare,
  LifeBuoy,
  Bell,
  Users,
  Activity,
} from "lucide-react";
import { NavLink } from "@/components/shared/NavLink";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import Image from "next/image";
import images from "@/config/image.config";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { getImageUrl } from "@/lib/utils";
const mainNavItems = [
  { title: "Dashboard", url: "/vendor/dashboard", icon: LayoutDashboard },
  { title: "Products", url: "/vendor/products", icon: Package },
  { title: "Orders", url: "/vendor/orders", icon: ShoppingCart },
  { title: "Inventory", url: "/vendor/inventory", icon: Warehouse },
  { title: "Shipments", url: "/vendor/shipments", icon: Truck },
  { title: "Reviews", url: "/vendor/reviews", icon: Star },
  { title: "Billing", url: "/vendor/billing", icon: FileText },
  { title: "POS", url: "/vendor/pos", icon: Store },
];

const otherNavItems = [
  { title: "Notifications", url: "/vendor/notifications", icon: Bell },
  { title: "Messages", url: "/vendor/messages", icon: MessageSquare },
  { title: "Support", url: "/vendor/support", icon: LifeBuoy },
  { title: "Team", url: "/vendor/team", icon: Users },
  { title: "Activity Logs", url: "/vendor/activity", icon: Activity },
  { title: "Settings", url: "/vendor/settings", icon: Settings },
];

const AppSidebar = () => {
  const { open } = useSidebar();
  const vendor = useSelector((state: RootState) => state.vendor);

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border">
        <div className={`${open ? "h-12 w-24" : "h-12 w-12"} relative px-2`}>
          <Image src={images.logo} alt="Logo" fill className="object-contain" />
        </div>
      </SidebarHeader>
      <SidebarHeader className="border-b border-sidebar-border">
        <NavLink to="/vendor/profile">
          <div className={`flex items-center gap-2 ${open ? "px-2" : ""} py-2`}>
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center overflow-hidden">
              {vendor.profile?.shopLogo ? (
                <Image
                  src={getImageUrl(vendor.profile.shopLogo)}
                  alt="Shop Logo"
                  height={50}
                  width={50}
                  className="object-cover rounded-lg"
                  unoptimized
                />
              ) : (
                <Store className="h-5 w-5 text-primary-foreground" />
              )}
            </div>
            {open && (
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-sidebar-foreground">
                  {vendor?.profile?.name || "SHOP"}
                </span>
                <span className="text-xs text-sidebar-foreground/60 capitalize">
                  {vendor?.profile?.personalInfo.role || "Vendor"}
                </span>
              </div>
            )}
          </div>
        </NavLink>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Main Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainNavItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      className="hover:bg-sidebar-accent"
                      activeClassName="bg-sidebar-accent text-sidebar-primary font-medium"
                    >
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <item.icon className="h-5 w-5" />
                        </TooltipTrigger>
                        <TooltipContent side="right">
                          <p>{item.title}</p>
                        </TooltipContent>
                      </Tooltip>
                      <span>{item.title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Other</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {otherNavItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      className="hover:bg-sidebar-accent"
                      activeClassName="bg-sidebar-accent text-sidebar-primary font-medium"
                    >
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <item.icon className="h-5 w-5" />
                        </TooltipTrigger>
                        <TooltipContent side="right">
                          <p>{item.title}</p>
                        </TooltipContent>
                      </Tooltip>
                      <span>{item.title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border">
        <div className="p-4">
          {open && (
            <div className="text-xs text-sidebar-foreground/60">
              © 2025 Kalpamart
            </div>
          )}
        </div>
      </SidebarFooter>
    </Sidebar>
  );
};

export { AppSidebar };
