import { Middleware } from "@reduxjs/toolkit";
import { logout } from "../slices/authSlice";
import { toast } from "sonner";

/**
 * Authentication Middleware
 * Handles side effects ONLY for refresh token failure (410 status)
 * - Shows toast notification when refresh token fails
 * - Redirects to login page on refresh token failure
 * - Ignores manual logout actions
 */
export const authMiddleware: Middleware = () => (next) => (action) => {
  // Check if this is a logout action with 410 status (refresh token failure)
  if (logout.match(action)) {
    const statusCode = action.payload?.statusCode;

    // Only handle 410 status code (refresh token failure)
    if (statusCode === 410) {
      // Show toast notification for session expiry
      toast.error("Session expired. Please login to access the admin panel.", {
        duration: 5000,
      });

      // Redirect to login page after a short delay
      // This ensures the toast is visible before redirect
      setTimeout(() => {
        if (typeof window !== "undefined") {
          window.location.href = "/auth";
        }
      }, 500);
    }
  }

  return next(action);
};
