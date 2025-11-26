"use client";

import { motion } from "framer-motion";
import { ShieldAlert, Home, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";

/**
 * Unauthorized Access Page
 * Displayed when user tries to access a route they don't have permission for
 */
export default function UnauthorizedPage() {
  const router = useRouter();
  const { isAuthenticated, user } = useSelector(
    (state: RootState) => state.auth
  );

  const handleGoBack = () => {
    if (!isAuthenticated) {
      router.push("/auth");
    } else if (user?.role === "admin") {
      router.push("/admin/dashboard");
    } else if (user?.role === "vendor") {
      router.push("/vendor/dashboard");
    } else {
      router.push("/");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-destructive/5 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="max-w-md w-full"
      >
        <div className="bg-card border border-border rounded-2xl shadow-2xl p-8 text-center">
          {/* Icon */}
          <div className="mb-6 flex justify-center">
            <div className="rounded-full bg-destructive/10 p-6">
              <ShieldAlert className="h-16 w-16 text-destructive" />
            </div>
          </div>

          {/* Title */}
          <h1 className="text-3xl font-bold text-foreground mb-3">
            Access Denied
          </h1>

          {/* Message */}
          <p className="text-muted-foreground mb-2">
            You don't have permission to access this page.
          </p>

          {isAuthenticated && user ? (
            <p className="text-sm text-muted-foreground mb-6">
              Your account role:{" "}
              <span className="font-semibold text-foreground capitalize">
                {user.role}
              </span>
            </p>
          ) : (
            <p className="text-sm text-muted-foreground mb-6">
              Please log in to continue.
            </p>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              onClick={handleGoBack}
              className="bg-orange-500 hover:bg-orange-600"
            >
              <Home className="mr-2 h-4 w-4" />
              {isAuthenticated ? "Go to Dashboard" : "Go Home"}
            </Button>

            {!isAuthenticated && (
              <Button onClick={() => router.push("/auth")} variant="outline">
                <LogIn className="mr-2 h-4 w-4" />
                Sign In
              </Button>
            )}
          </div>

          {/* Additional Info */}
          <div className="mt-8 pt-6 border-t border-border">
            <p className="text-xs text-muted-foreground">
              If you believe this is an error, please contact support.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
