"use client";
import { motion } from "framer-motion";
import {
  Star,
  Users,
  Package,
  BadgeCheck,
  MessageCircle,
  UserPlus,
  Heart,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Vendor } from "../types";
import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

interface StoreHeaderProps {
  vendor: Vendor;
}

export const StoreHeader = ({ vendor }: StoreHeaderProps) => {
  const [isFollowing, setIsFollowing] = useState(false);
  const [followers, setFollowers] = useState(vendor.followers);
  const params = useParams();
  const storeId = params?.id || vendor.id;

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
    setFollowers((prev) => (isFollowing ? prev - 1 : prev + 1));
  };

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + "K";
    }
    return num.toString();
  };

  return (
    <div className="relative">
      {/* Banner */}
      <div className="relative h-48 md:h-64 lg:h-80 overflow-hidden">
        <img
          src={vendor.banner}
          alt={`${vendor.name} banner`}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-foreground/60 via-foreground/20 to-transparent" />
      </div>

      {/* Store Info */}
      <div className="kalpa-container relative -mt-16 md:-mt-20 pb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white dark:bg-card rounded-2xl shadow-lg border border-gray-100 dark:border-border p-4 md:p-6"
        >
          <div className="flex flex-col md:flex-row gap-4 md:gap-6">
            {/* Logo */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="relative -mt-16 md:-mt-20 mx-auto md:mx-0"
            >
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-white dark:border-card overflow-hidden bg-white dark:bg-card shadow-md">
                <img
                  src={vendor.logo}
                  alt={vendor.name}
                  className="w-full h-full object-cover"
                />
              </div>
              {vendor.isVerified && (
                <div className="absolute -bottom-1 -right-1 bg-orange-500 rounded-full p-1.5 shadow-sm">
                  <BadgeCheck className="w-4 h-4 text-primary-foreground" />
                </div>
              )}
            </motion.div>

            {/* Info */}
            <div className="flex-1 text-center md:text-left">
              <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-3 mb-2">
                <h1 className="text-2xl md:text-3xl font-bold text-foreground">
                  {vendor.name}
                </h1>
                {vendor.isVerified && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-orange-50 dark:bg-orange-500/10 text-orange-600 dark:text-orange-500 text-xs font-medium mx-auto md:mx-0 w-fit">
                    <BadgeCheck className="w-3.5 h-3.5" />
                    Verified Seller
                  </span>
                )}
              </div>

              {/* Rating */}
              <div className="flex items-center justify-center md:justify-start gap-2 mb-3">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(vendor.rating)
                          ? "text-orange-500 fill-orange-500"
                          : "text-gray-300 dark:text-muted-foreground"
                      }`}
                    />
                  ))}
                </div>
                <span className="font-semibold text-foreground">
                  {vendor.rating}
                </span>
                <span className="text-muted-foreground">
                  ({vendor.reviewCount} reviews)
                </span>
              </div>

              {/* Stats */}
              <div className="flex items-center justify-center md:justify-start gap-6 text-sm">
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Users className="w-4 h-4" />
                  <span className="font-medium text-foreground">
                    {formatNumber(followers)}
                  </span>
                  <span>Followers</span>
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Package className="w-4 h-4" />
                  <span className="font-medium text-foreground">
                    {vendor.productCount}
                  </span>
                  <span>Products</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row md:flex-col gap-3 mt-4 md:mt-0">
              <Button
                onClick={handleFollow}
                variant={isFollowing ? "outline" : "default"}
                className={`gap-2 ${
                  isFollowing
                    ? "border-orange-500 text-orange-600 dark:text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-500/10"
                    : "bg-orange-500 hover:bg-orange-600 text-white"
                }`}
              >
                {isFollowing ? (
                  <>
                    <Heart className="w-4 h-4 fill-current" />
                    Following
                  </>
                ) : (
                  <>
                    <UserPlus className="w-4 h-4" />
                    Follow Store
                  </>
                )}
              </Button>
              <Link href={`/store/${storeId}/chat`}>
                <Button variant="outline" className="gap-2 w-full">
                  <MessageCircle className="w-4 h-4" />
                  Message
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
