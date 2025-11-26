"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles: Array<"admin" | "vendor" | "customer">;
  redirectTo?: string;
}

/**
 * Protected Route Component
 * Restricts access based on user role
 * Redirects unauthorized users to specified page or /unauthorized
 */
export default function ProtectedRoute({
  children,
  allowedRoles,
  redirectTo = "/unauthorized",
}: ProtectedRouteProps) {
  const router = useRouter();
  const { isAuthenticated, user } = useSelector(
    (state: RootState) => state.auth
  );

  const hasChecked = useRef(false);

  useEffect(() => {
    if (hasChecked.current) return;
    hasChecked.current = true;

    // Not authenticated - redirect to login
    if (!isAuthenticated) {
      router.push("/auth?redirect=login-required");
      return;
    }

    // Authenticated but wrong role - redirect to unauthorized
    if (user && !allowedRoles.includes(user.role)) {
      router.push(redirectTo);
      return;
    }
  }, [isAuthenticated, user, allowedRoles, redirectTo, router]);

  // Don't render children if not authenticated or unauthorized
  if (!isAuthenticated || !user) {
    return null;
  }

  if (!allowedRoles.includes(user.role)) {
    return null;
  }

  // Render children if authenticated and authorized
  return <>{children}</>;
}
