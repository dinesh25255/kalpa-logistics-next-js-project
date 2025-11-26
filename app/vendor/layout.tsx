import type { Metadata } from "next";
import VendorDashboardLayout from "@/components/layout/VendorDashboardLayout";
import ProtectedRoute from "@/components/shared/ProtectedRoute";

export const metadata: Metadata = {
  title: "Vendor Dashboard - Kalpamart",
  description: "Manage ecommerce site",
};

export default function layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ProtectedRoute allowedRoles={["vendor"]}>
      <VendorDashboardLayout>{children}</VendorDashboardLayout>
    </ProtectedRoute>
  );
}
