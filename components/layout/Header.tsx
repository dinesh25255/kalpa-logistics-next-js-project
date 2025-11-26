"use client";

import { useState } from "react";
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
  LayoutDashboard,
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
import Link from "next/link";
import { NavLink } from "../shared/NavLink";
import Image from "next/image";
import images from "@/config/image.config";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";

const Header = () => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const dispatch = useDispatch();

  // Get auth state from Redux
  const { isAuthenticated, user } = useSelector(
    (state: RootState) => state.auth
  );

  // Get cart and wishlist data from custom hooks
  const { cart } = useCart();
  const { wishlist } = useWishlist();
  const theme = useSelector((state: RootState) => state.theme.mode);

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border shadow-sm">
      {/* 🔹 Top Bar */}
      <div className="bg-black text-white py-2  px-4 md:px-8 lg:px-16">
        <div className="container mx-auto flex justify-between items-center text-xs sm:text-sm">
          <div className="flex items-center gap-4">
            <Link href={"#"}>Blog</Link>
            <Link href={"/track-order"}>Track Order</Link>
          </div>

          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                {user?.role === "admin" && (
                  <Link
                    href={"/admin/dashboard"}
                    className="hover:text-orange-500 transition-colors"
                  >
                    Dashboard
                  </Link>
                )}
                {user?.role === "vendor" && (
                  <Link
                    href={"/vendor/dashboard"}
                    className="hover:text-orange-500 transition-colors"
                  >
                    Dashboard
                  </Link>
                )}
                {user?.role === "customer" && (
                  <Link
                    href={"/profile"}
                    className="hover:text-orange-500 transition-colors"
                  >
                    My Account
                  </Link>
                )}
              </>
            ) : (
              <>
                <Link
                  href={"/auth"}
                  className="hover:text-orange-500 transition-colors"
                >
                  Login
                </Link>
                <Link
                  href={"/auth"}
                  className="hover:text-orange-500 transition-colors"
                >
                  Registration
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      {/* 🔹 Main Header */}
      <div className="container mx-auto py-4 px-4 md:px-8 lg:px-16">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <motion.div
            className="flex items-center gap-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <NavLink to="/">
              <Image
                src={images.logo}
                alt="Logo"
                height={50}
                width={80}
                objectFit="contain"
              />
            </NavLink>
          </motion.div>

          {/* Search Bar */}
          <motion.div
            className="flex-1 max-w-2xl hidden sm:block"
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
              <Button className="bg-orange-500 hover:bg-orange-600">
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
                <Moon className="h-6 w-6" />
              ) : (
                <Sun className="h-6 w-6" />
              )}
            </Button>

            {/* Wishlist */}
            <Button
              onClick={() => router.push("/wishlist")}
              variant="ghost"
              size="icon"
              className="relative"
            >
              <Heart className="h-6 w-6" />
              {wishlist.totalItems > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-secondary text-orange-500 text-xs flex items-center justify-center">
                  {wishlist.totalItems}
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
              <ShoppingCart className="h-6 w-6" />
              {cart.totalItems > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-secondary text-orange-500 text-xs flex items-center justify-center">
                  {cart.totalItems}
                </span>
              )}
            </Button>

            {/* Auth/Profile/Dashboard */}
            {isAuthenticated ? (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => {
                  if (user?.role === "admin") {
                    router.push("/admin/dashboard");
                  } else if (user?.role === "vendor") {
                    router.push("/vendor/dashboard");
                  } else {
                    router.push("/profile");
                  }
                }}
                title={
                  user?.role === "admin" || user?.role === "vendor"
                    ? "Dashboard"
                    : "My Account"
                }
              >
                {user?.role === "admin" || user?.role === "vendor" ? (
                  <LayoutDashboard className="h-5 w-5" />
                ) : (
                  <User className="h-5 w-5" />
                )}
              </Button>
            ) : (
              <Button
                onClick={() => router.push("/auth")}
                className="bg-orange-500 hover:bg-orange-600"
              >
                Sign In
              </Button>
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
