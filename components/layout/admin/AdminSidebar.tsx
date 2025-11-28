"use client";
import {
  LayoutDashboard,
  Users,
  Package,
  ShoppingCart,
  BarChart3,
  Settings,
  Store,
  MessageSquare,
  FileText,
  Wallet,
  Tag,
  Megaphone,
  Shield,
  FolderTree,
  MapPin,
  Palette,
  Ruler,
} from "lucide-react";
import { NavLink } from "@/components/shared/NavLink";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import Image from "next/image";
import images from "@/config/image.config";

const mainNavItems = [
  { title: "Dashboard", url: "/admin/dashboard", icon: LayoutDashboard },
  { title: "Analytics", url: "/admin/analytics", icon: BarChart3 },
];

const managementItems = [
  { title: "Vendors", url: "/admin/vendors", icon: Store },
  { title: "Customers", url: "/admin/customers", icon: Users },
  { title: "Products", url: "/admin/products", icon: Package },
  { title: "Product Colors", url: "/admin/product-colors", icon: Palette },
  { title: "Product Sizes", url: "/admin/product-sizes", icon: Ruler },
  { title: "Orders", url: "/admin/orders", icon: ShoppingCart },
  { title: "Categories", url: "/admin/categories", icon: FolderTree },
  { title: "Locations", url: "/admin/location", icon: MapPin },
];

const financeItems = [
  { title: "Commissions", url: "/admin/commissions", icon: Wallet },
  { title: "Payouts", url: "/admin/payouts", icon: FileText },
];

const marketingItems = [
  { title: "Campaigns", url: "/admin/campaigns", icon: Megaphone },
  { title: "Coupons", url: "/admin/coupons", icon: Tag },
];

const systemItems = [
  { title: "Support", url: "/admin/support", icon: MessageSquare },
  { title: "Security", url: "/admin/security", icon: Shield },
  { title: "Settings", url: "/admin/settings", icon: Settings },
];

export function AdminSidebar() {
  const { state } = useSidebar();
  const currentPath = usePathname();

  const isActive = (path: string) => {
    if (path === "/") return currentPath === "/";
    return currentPath.startsWith(path);
  };

  const renderNavGroup = (items: typeof mainNavItems, label?: string) => (
    <SidebarGroup>
      {label && <SidebarGroupLabel>{label}</SidebarGroupLabel>}
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton asChild isActive={isActive(item.url)}>
                <NavLink to={item.url}>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <item.icon className="h-5 w-5" />
                    </TooltipTrigger>
                    <TooltipContent side="right">
                      <p>{item.title}</p>
                    </TooltipContent>
                  </Tooltip>
                  {state !== "collapsed" && <span>{item.title}</span>}
                </NavLink>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );

  return (
    <Sidebar collapsible="icon" className="border-r border-border">
      <SidebarHeader className="border-b border-sidebar-border">
        <div
          className={`${
            state !== "collapsed" ? "h-12 w-24" : "h-12 w-12"
          } relative px-2`}
        >
          <Image src={images.logo} alt="Logo" fill className="object-contain" />
        </div>
      </SidebarHeader>
      <SidebarContent className="pt-4">
        {renderNavGroup(mainNavItems)}
        {renderNavGroup(managementItems, "Management")}
        {renderNavGroup(financeItems, "Finance")}
        {renderNavGroup(marketingItems, "Marketing")}
        {renderNavGroup(systemItems, "System")}
      </SidebarContent>
    </Sidebar>
  );
}
