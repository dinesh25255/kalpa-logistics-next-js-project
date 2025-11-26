"use client";

import { Button } from "@/components/ui/button";
import { Heart, Loader2 } from "lucide-react";
import { useWishlist } from "@/hooks/useWishlist";
import { cn } from "@/lib/utils";

interface AddToWishlistButtonProps {
  product: {
    productId: string;
    name: string;
    price: number;
    image: string;
  };
  variant?: "default" | "outline" | "ghost";
  size?: "default" | "sm" | "lg" | "icon";
  className?: string;
  showText?: boolean;
}

/**
 * Add to Wishlist Button Component
 * Handles adding/removing products from wishlist with loading states
 * Shows filled heart if product is in wishlist
 */
export function AddToWishlistButton({
  product,
  variant = "outline",
  size = "icon",
  className,
  showText = false,
}: AddToWishlistButtonProps) {
  const {
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    isAdding,
    isRemoving,
    wishlist,
  } = useWishlist();

  const inWishlist = isInWishlist(product.productId);
  const isLoading = isAdding || isRemoving;

  const handleToggleWishlist = async (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigation if inside a link
    e.stopPropagation(); // Prevent event bubbling

    if (inWishlist) {
      // Find the item in wishlist to get its _id
      const wishlistItem = wishlist.items.find(
        (item) => item.productId === product.productId
      );
      if (wishlistItem) {
        await removeFromWishlist(wishlistItem._id, product.name);
      }
    } else {
      await addToWishlist(product);
    }
  };

  return (
    <Button
      onClick={handleToggleWishlist}
      disabled={isLoading}
      variant={variant}
      size={size}
      className={cn(className, inWishlist && "text-red-500 hover:text-red-600")}
    >
      {isLoading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <Heart className={cn("h-4 w-4", inWishlist && "fill-current")} />
      )}
      {showText && (
        <span className="ml-2">
          {isLoading
            ? "Loading..."
            : inWishlist
            ? "In Wishlist"
            : "Add to Wishlist"}
        </span>
      )}
    </Button>
  );
}
