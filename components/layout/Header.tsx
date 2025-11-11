"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Search,
  ShoppingCart,
  Heart,
  Menu,
  Sun,
  Moon,
  User,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { toggleTheme } from "@/store/slices/themeSlice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
// import { supabase } from "@/integrations/supabase/client";

const Header = () => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const dispatch = useDispatch();

  const cartItems = useSelector((state: RootState) => state.cart.items);
  const wishlistItems = useSelector((state: RootState) => state.wishlist.items);
  const theme = useSelector((state: RootState) => state.theme.mode);

  // 🔑 Supabase Auth Session Check
  //   useEffect(() => {
  //     const checkUser = async () => {
  //       const { data } = await supabase.auth.getSession();
  //       setIsLoggedIn(!!data.session);
  //     };

  //     checkUser();

  //     const {
  //       data: { subscription },
  //     } = supabase.auth.onAuthStateChange((_event, session) => {
  //       setIsLoggedIn(!!session);
  //     });

  //     return () => {
  //       subscription.unsubscribe();
  //     };
  //   }, []);

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border shadow-sm">
      {/* 🔹 Top Bar */}
      <div className="bg-primary text-primary-foreground py-2 px-4">
        <div className="container mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center gap-4">
            <span>Rs. (Nepalese Rupees)</span>
            <span>Track Order</span>
          </div>

          <div className="flex items-center gap-4">
            {isLoggedIn ? (
              <span
                className="cursor-pointer"
                onClick={() => router.push("/profile")}
              >
                My Account
              </span>
            ) : (
              <>
                <span
                  className="cursor-pointer"
                  onClick={() => router.push("/auth")}
                >
                  Login
                </span>
                <span
                  className="cursor-pointer"
                  onClick={() => router.push("/auth")}
                >
                  Registration
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* 🔹 Main Header */}
      <div className="container mx-auto py-4 px-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <motion.div
            className="flex items-center gap-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div
              className="text-2xl font-bold text-primary cursor-pointer"
              onClick={() => router.push("/")}
            >
              Kalpamart
            </div>
          </motion.div>

          {/* Search Bar */}
          <motion.div
            className="flex-1 max-w-2xl"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="flex gap-2">
              <Input
                type="text"
                placeholder="I'm shopping for..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1"
              />
              <Select defaultValue="all">
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="kitchen">Kitchen Supplies</SelectItem>
                  <SelectItem value="fashion">Fashion</SelectItem>
                  <SelectItem value="beauty">Health & Beauty</SelectItem>
                  <SelectItem value="jewelry">Jewelry</SelectItem>
                  <SelectItem value="groceries">Groceries</SelectItem>
                </SelectContent>
              </Select>
              <Button className="bg-secondary hover:bg-secondary/90">
                <Search className="h-5 w-5" />
              </Button>
            </div>
          </motion.div>

          {/* Actions */}
          <motion.div
            className="flex items-center gap-4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => dispatch(toggleTheme())}
            >
              {theme === "light" ? (
                <Moon className="h-5 w-5" />
              ) : (
                <Sun className="h-5 w-5" />
              )}
            </Button>

            {/* Wishlist */}
            <Button
              onClick={() => router.push("/wishlist")}
              variant="ghost"
              size="icon"
              className="relative"
            >
              <Heart className="h-5 w-5" />
              {wishlistItems.length > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-secondary text-secondary-foreground text-xs flex items-center justify-center">
                  {wishlistItems.length}
                </span>
              )}
            </Button>

            {/* Cart */}
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={() => router.push("/cart")}
            >
              <ShoppingCart className="h-5 w-5" />
              {cartItems.length > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-secondary text-secondary-foreground text-xs flex items-center justify-center">
                  {cartItems.length}
                </span>
              )}
            </Button>

            {/* Auth/Profile */}
            {isLoggedIn ? (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => router.push("/profile")}
              >
                <User className="h-5 w-5" />
              </Button>
            ) : (
              <Button onClick={() => router.push("/auth")}>Sign In</Button>
            )}

            {/* Mobile Menu */}
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </motion.div>
        </div>
      </div>
    </header>
  );
};

export default Header;
