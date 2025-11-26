import type { Metadata } from "next";
import AdminDashboardLayout from "@/components/layout/AdminDashboardLayout";
import ProtectedRoute from "@/components/shared/ProtectedRoute";

export const metadata: Metadata = {
  title: "Admin Dashboard - Kalpamart",
  description: "Manage ecommerce site",
};

export default function layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <AdminDashboardLayout>{children}</AdminDashboardLayout>
    </ProtectedRoute>
  );
}
