"use client";

import { Button } from "@/components/ui/button";
import { ShoppingCart, Loader2 } from "lucide-react";
import { useCart } from "@/hooks/useCart";

interface AddToCartButtonProps {
  product: {
    productId: string;
    name: string;
    price: number;
    image: string;
  };
  quantity?: number;
  variant?: "default" | "outline" | "ghost";
  size?: "default" | "sm" | "lg" | "icon";
  className?: string;
  showText?: boolean;
}

/**
 * Add to Cart Button Component
 * Handles adding products to cart with loading states
 */
export function AddToCartButton({
  product,
  quantity = 1,
  variant = "default",
  size = "default",
  className,
  showText = true,
}: AddToCartButtonProps) {
  const { addToCart, isAdding } = useCart();

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigation if inside a link
    e.stopPropagation(); // Prevent event bubbling

    await addToCart({ ...product, quantity });
  };

  return (
    <Button
      onClick={handleAddToCart}
      disabled={isAdding}
      variant={variant}
      size={size}
      className={className}
    >
      {isAdding ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <ShoppingCart className="h-4 w-4" />
      )}
      {showText && (
        <span className="ml-2">{isAdding ? "Adding..." : "Add to Cart"}</span>
      )}
    </Button>
  );
}
