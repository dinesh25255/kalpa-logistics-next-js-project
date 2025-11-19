"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff } from "lucide-react";
// import { useRouter } from "next/router";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  //   const router = useRouter();

  //   useEffect(() => {
  //     const checkUser = async () => {
  //       const {
  //         data: { session },
  //       } = await supabase.auth.getSession();
  //       if (session) {
  //         navigate("/");
  //       }
  //     };
  //     checkUser();
  //   }, [navigate]);

  //   const handleAuth = async (e: React.FormEvent) => {
  //     e.preventDefault();
  //     setLoading(true);

  //     try {
  //       if (isLogin) {
  //         const { error } = await supabase.auth.signInWithPassword({
  //           email,
  //           password,
  //         });

  //         if (error) throw error;

  //         toast({
  //           title: "Welcome back!",
  //           description: "You have successfully logged in.",
  //         });
  //         navigate("/");
  //       } else {
  //         const { error } = await supabase.auth.signUp({
  //           email,
  //           password,
  //           options: {
  //             data: {
  //               full_name: fullName,
  //             },
  //             emailRedirectTo: `${window.location.origin}/`,
  //           },
  //         });

  //         if (error) throw error;

  //         toast({
  //           title: "Account created!",
  //           description: "You can now start shopping.",
  //         });
  //         navigate("/");
  //       }
  //     } catch (error: any) {
  //       toast({
  //         variant: "destructive",
  //         title: "Error",
  //         description: error.message || "An error occurred",
  //       });
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  const handleAuth = () => {};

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

          <form onSubmit={handleAuth} className="space-y-6">
            {!isLogin && (
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <Input
                  id="fullName"
                  type="text"
                  placeholder="John Doe"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <Button
              size={"lg"}
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600"
              disabled={loading}
            >
              {loading ? "Loading..." : isLogin ? "Sign In" : "Sign Up"}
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
};

export default Auth;
