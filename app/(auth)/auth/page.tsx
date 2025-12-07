"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff, AlertCircle } from "lucide-react";
import { toast } from "sonner";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// RTK Query hooks
import { useRegisterMutation, useLoginMutation } from "@/store/api/authApi";

// -----------------------------
// ZOD SCHEMAS
// -----------------------------
const loginSchema = z.object({
  mode: z.literal("login"),
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Min 6 characters"),
});

const signupSchema = z.object({
  mode: z.literal("signup"),
  fullName: z.string().min(3, "Full name must be at least 3 characters"),
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Min 6 characters"),
});

const authSchema = z.discriminatedUnion("mode", [loginSchema, signupSchema]);

type AuthFormData = z.infer<typeof authSchema>;

function AuthContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [apiError, setApiError] = useState<string>("");

  // Prevent duplicate toast in React Strict Mode
  const hasShownToast = useRef(false);

  // RTK Query mutations
  const [register, { isLoading: isRegistering }] = useRegisterMutation();
  const [login, { isLoading: isLoggingIn }] = useLoginMutation();

  const {
    register: registerField,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<AuthFormData>({
    resolver: zodResolver(authSchema),
    defaultValues: {
      mode: "login",
      email: "",
      password: "",
    },
  });

  const currentMode = watch("mode");

  // Show toast if redirected from protected route
  useEffect(() => {
    const redirect = searchParams.get("redirect");
    if (redirect === "login-required" && !hasShownToast.current) {
      hasShownToast.current = true;
      toast.error("Login Required!", {
        description: "Please login to access this page",
      });
    }

    if (redirect === "vendor-signup" && !hasShownToast.current) {
      hasShownToast.current = true;
      toast.success(
        "Vendor registration successful! Your role has been updated. Please sign in again to continue.",
        { duration: 5000 }
      );
    }
  }, [searchParams]);

  useEffect(() => {
    setApiError(""); // Clear API error when switching modes
    reset(
      isLogin
        ? {
            mode: "login",
            email: "",
            password: "",
          }
        : {
            mode: "signup",
            fullName: "",
            email: "",
            password: "",
          }
    );
  }, [isLogin, reset]);

  const onSubmit = async (data: AuthFormData) => {
    setApiError(""); // Clear previous errors

    try {
      if (data.mode === "signup") {
        // Register user
        const response = await register({
          name: data.fullName,
          email: data.email,
          password: data.password,
          role: "customer", // Default role for public signup
        }).unwrap();

        // Show success message
        toast.success(response.message || "Registration successful!");

        // Navigate to home page
        router.push("/");
      } else {
        // Login user
        const response = await login({
          email: data.email,
          password: data.password,
        }).unwrap();

        // Show success message
        toast.success(response.message || "Login successful!");

        // Navigate based on user role
        const userRole = response.data.user.role;
        if (userRole === "admin") {
          router.push("/admin/dashboard");
        } else if (userRole === "vendor") {
          router.push("/vendor/dashboard");
        } else {
          router.push("/");
        }
      }
    } catch (err: any) {
      // Handle API errors
      console.error("Authentication error:", err);

      let errorMessage = "An error occurred. Please try again.";

      if (err.data) {
        // Extract error message from API response
        errorMessage = err.data.message || errorMessage;

        // Handle validation errors if they exist and are not empty
        if (
          err.data.errors &&
          Array.isArray(err.data.errors) &&
          err.data.errors.length > 0
        ) {
          errorMessage = err.data.errors.join(", ");
        }
      } else if (err.error) {
        errorMessage = err.error;
      } else if (err.message) {
        errorMessage = err.message;
      }

      setApiError(errorMessage);
      toast.error(errorMessage);
    }
  };

  const isSubmitting = isRegistering || isLoggingIn;

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-background via-background to-primary/5 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="bg-card border border-border rounded-2xl shadow-2xl p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              {isLogin ? "Welcome to Kalpamart" : "Create Account"}
            </h1>
            <p className="text-muted-foreground">
              {isLogin
                ? "Sign in to continue shopping"
                : "Join Kalpamart today"}
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* API Error Display */}
            {apiError && (
              <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3 flex items-start gap-2">
                <AlertCircle className="h-5 w-5 text-destructive mt-0.5 shrink-0" />
                <p className="text-sm text-destructive">{apiError}</p>
              </div>
            )}

            {currentMode === "signup" && (
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <Input
                  id="fullName"
                  placeholder="John Doe"
                  {...registerField("fullName")}
                />

                {"fullName" in errors && errors.fullName && (
                  <p className="text-red-500 text-sm">
                    {errors.fullName.message}
                  </p>
                )}
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                {...registerField("email")}
              />
              {errors.email && (
                <p className="text-red-500 text-sm">{errors.email.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  {...registerField("password")}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>

              {errors.password && (
                <p className="text-red-500 text-sm">
                  {errors.password.message}
                </p>
              )}
            </div>

            <Button
              size="lg"
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Loading..." : isLogin ? "Sign In" : "Sign Up"}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-sm text-primary hover:underline cursor-pointer"
            >
              {isLogin
                ? "Don't have an account? Sign up"
                : "Already have an account? Sign in"}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function Auth() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
        </div>
      }
    >
      <AuthContent />
    </Suspense>
  );
}
