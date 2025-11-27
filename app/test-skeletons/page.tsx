"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

// Shared
import ProductCardSkeleton from "@/components/skeletons/shared/ProductCardSkeleton";
import StatsCardSkeleton from "@/components/skeletons/shared/StatsCardSkeleton";
import ChartSkeleton from "@/components/skeletons/shared/ChartSkeleton";
import TableSkeleton from "@/components/skeletons/shared/TableSkeleton";
import FormSkeleton from "@/components/skeletons/shared/FormSkeleton";

// Ecom
import HomePageSkeleton from "@/components/skeletons/ecom/HomePageSkeleton";
import ProductListingSkeleton from "@/components/skeletons/ecom/ProductListingSkeleton";
import ProductDetailSkeleton from "@/components/skeletons/ecom/ProductDetailSkeleton";
import CartPageSkeleton from "@/components/skeletons/ecom/CartPageSkeleton";
import CheckoutPageSkeleton from "@/components/skeletons/ecom/CheckoutPageSkeleton";
import WishlistPageSkeleton from "@/components/skeletons/ecom/WishlistPageSkeleton";
import UserProfileSkeleton from "@/components/skeletons/ecom/UserProfileSkeleton";
import OrderHistorySkeleton from "@/components/skeletons/ecom/OrderHistorySkeleton";
import OrderDetailSkeleton from "@/components/skeletons/ecom/OrderDetailSkeleton";

// Vendor
import VendorDashboardSkeleton from "@/components/skeletons/vendor/VendorDashboardSkeleton";
import VendorProductListSkeleton from "@/components/skeletons/vendor/VendorProductListSkeleton";
import VendorProductCreateSkeleton from "@/components/skeletons/vendor/VendorProductCreateSkeleton";
import VendorOrdersSkeleton from "@/components/skeletons/vendor/VendorOrdersSkeleton";
import VendorInventorySkeleton from "@/components/skeletons/vendor/VendorInventorySkeleton";
import VendorReviewsSkeleton from "@/components/skeletons/vendor/VendorReviewsSkeleton";
import VendorBillingSkeleton from "@/components/skeletons/vendor/VendorBillingSkeleton";
import VendorSettingsSkeleton from "@/components/skeletons/vendor/VendorSettingsSkeleton";
import VendorProfileSkeleton from "@/components/skeletons/vendor/VendorProfileSkeleton";
import VendorTeamSkeleton from "@/components/skeletons/vendor/VendorTeamSkeleton";
import VendorShipmentsSkeleton from "@/components/skeletons/vendor/VendorShipmentsSkeleton";
import VendorMessagesSkeleton from "@/components/skeletons/vendor/VendorMessagesSkeleton";
import VendorSupportSkeleton from "@/components/skeletons/vendor/VendorSupportSkeleton";
import VendorPOSSkeleton from "@/components/skeletons/vendor/VendorPOSSkeleton";

// Admin
import AdminDashboardSkeleton from "@/components/skeletons/admin/AdminDashboardSkeleton";
import AdminProductsSkeleton from "@/components/skeletons/admin/AdminProductsSkeleton";
import AdminOrdersSkeleton from "@/components/skeletons/admin/AdminOrdersSkeleton";
import AdminCustomersSkeleton from "@/components/skeletons/admin/AdminCustomersSkeleton";
import AdminVendorsSkeleton from "@/components/skeletons/admin/AdminVendorsSkeleton";
import AdminCategoriesSkeleton from "@/components/skeletons/admin/AdminCategoriesSkeleton";
import AdminCouponsSkeleton from "@/components/skeletons/admin/AdminCouponsSkeleton";
import AdminCampaignsSkeleton from "@/components/skeletons/admin/AdminCampaignsSkeleton";
import AdminPayoutsSkeleton from "@/components/skeletons/admin/AdminPayoutsSkeleton";
import AdminCommissionsSkeleton from "@/components/skeletons/admin/AdminCommissionsSkeleton";
import AdminAnalyticsSkeleton from "@/components/skeletons/admin/AdminAnalyticsSkeleton";
import AdminSecuritySkeleton from "@/components/skeletons/admin/AdminSecuritySkeleton";
import AdminSettingsSkeleton from "@/components/skeletons/admin/AdminSettingsSkeleton";
import AdminSupportSkeleton from "@/components/skeletons/admin/AdminSupportSkeleton";

const skeletons = {
  // Shared
  "Shared: Product Card": () => (
    <div className="p-8 max-w-sm">
      <ProductCardSkeleton />
    </div>
  ),
  "Shared: Stats Card": () => (
    <div className="p-8 max-w-sm">
      <StatsCardSkeleton />
    </div>
  ),
  "Shared: Chart": () => (
    <div className="p-8 max-w-xl">
      <ChartSkeleton />
    </div>
  ),
  "Shared: Table": () => (
    <div className="p-8">
      <TableSkeleton />
    </div>
  ),
  "Shared: Form": () => (
    <div className="p-8 max-w-2xl">
      <FormSkeleton />
    </div>
  ),

  // Ecom
  "Ecom: Home": HomePageSkeleton,
  "Ecom: Product List": ProductListingSkeleton,
  "Ecom: Product Detail": ProductDetailSkeleton,
  "Ecom: Cart": CartPageSkeleton,
  "Ecom: Checkout": CheckoutPageSkeleton,
  "Ecom: Wishlist": WishlistPageSkeleton,
  "Ecom: Profile": UserProfileSkeleton,
  "Ecom: Order History": OrderHistorySkeleton,
  "Ecom: Order Detail": OrderDetailSkeleton,

  // Vendor
  "Vendor: Dashboard": VendorDashboardSkeleton,
  "Vendor: Product List": VendorProductListSkeleton,
  "Vendor: Product Create": VendorProductCreateSkeleton,
  "Vendor: Orders": VendorOrdersSkeleton,
  "Vendor: Inventory": VendorInventorySkeleton,
  "Vendor: Reviews": VendorReviewsSkeleton,
  "Vendor: Billing": VendorBillingSkeleton,
  "Vendor: Settings": VendorSettingsSkeleton,
  "Vendor: Profile": VendorProfileSkeleton,
  "Vendor: Team": VendorTeamSkeleton,
  "Vendor: Shipments": VendorShipmentsSkeleton,
  "Vendor: Messages": VendorMessagesSkeleton,
  "Vendor: Support": VendorSupportSkeleton,
  "Vendor: POS": VendorPOSSkeleton,

  // Admin
  "Admin: Dashboard": AdminDashboardSkeleton,
  "Admin: Products": AdminProductsSkeleton,
  "Admin: Orders": AdminOrdersSkeleton,
  "Admin: Customers": AdminCustomersSkeleton,
  "Admin: Vendors": AdminVendorsSkeleton,
  "Admin: Categories": AdminCategoriesSkeleton,
  "Admin: Coupons": AdminCouponsSkeleton,
  "Admin: Campaigns": AdminCampaignsSkeleton,
  "Admin: Payouts": AdminPayoutsSkeleton,
  "Admin: Commissions": AdminCommissionsSkeleton,
  "Admin: Analytics": AdminAnalyticsSkeleton,
  "Admin: Security": AdminSecuritySkeleton,
  "Admin: Settings": AdminSettingsSkeleton,
  "Admin: Support": AdminSupportSkeleton,
};

export default function TestSkeletonsPage() {
  const [selected, setSelected] =
    useState<keyof typeof skeletons>("Ecom: Home");
  const Component = skeletons[selected];

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <div className="w-64 border-r border-border flex flex-col bg-card">
        <div className="p-4 border-b border-border font-bold">
          Skeleton Viewer
        </div>
        <ScrollArea className="flex-1">
          <div className="p-2 space-y-1">
            {Object.keys(skeletons).map((key) => (
              <Button
                key={key}
                variant={selected === key ? "secondary" : "ghost"}
                className="w-full justify-start text-sm"
                onClick={() => setSelected(key as keyof typeof skeletons)}
              >
                {key}
              </Button>
            ))}
          </div>
        </ScrollArea>
      </div>
      <div className="flex-1 overflow-auto bg-background">
        <Component />
      </div>
    </div>
  );
}
