import { Middleware } from "@reduxjs/toolkit";
import { logout } from "../slices/authSlice";
import { toast } from "sonner";

/**
 * Authentication Middleware
 * Handles side effects when auth actions are dispatched
 * - Shows toast notifications
 * - Redirects to login page on logout
 */
export const authMiddleware: Middleware = () => (next) => (action) => {
  // Check if this is a logout action
  if (logout.match(action)) {
    // Show toast notification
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

  return next(action);
};
