import { toast } from "sonner";
import {
  useGetWishlistQuery,
  useAddToWishlistMutation,
  useRemoveFromWishlistMutation,
  useClearWishlistMutation,
} from "@/store/api/wishlistApi";

/**
 * Custom hook for wishlist operations
 * Provides wishlist data and actions with toast notifications and error handling
 */
export function useWishlist() {
  // Fetch wishlist data
  const {
    data: wishlistData,
    isLoading,
    error,
    refetch,
  } = useGetWishlistQuery();

  // Mutations
  const [addToWishlistMutation, { isLoading: isAdding }] =
    useAddToWishlistMutation();
  const [removeFromWishlistMutation, { isLoading: isRemoving }] =
    useRemoveFromWishlistMutation();
  const [clearWishlistMutation, { isLoading: isClearing }] =
    useClearWishlistMutation();

  /**
   * Add item to wishlist
   * Shows success toast and handles errors gracefully
   */
  const addToWishlist = async (product: {
    productId: string;
    name: string;
    price: number;
    image: string;
  }) => {
    try {
      await addToWishlistMutation({
        productId: product.productId,
      }).unwrap();

      toast.success("Added to wishlist!", {
        description: `${product.name} has been added to your wishlist`,
      });

      return true;
    } catch (error: any) {
      toast.error("Failed to add to wishlist", {
        description: error.data?.message || "Please try again",
      });
      return false;
    }
  };

  /**
   * Remove item from wishlist
   */
  const removeFromWishlist = async (itemId: string, itemName?: string) => {
    try {
      await removeFromWishlistMutation({ itemId }).unwrap();

      toast.success("Removed from wishlist", {
        description: itemName ? `${itemName} removed` : undefined,
      });

      return true;
    } catch (error: any) {
      toast.error("Failed to remove item", {
        description: error.data?.message || "Please try again",
      });
      return false;
    }
  };

  /**
   * Clear entire wishlist
   */
  const clearWishlist = async () => {
    try {
      await clearWishlistMutation().unwrap();

      toast.success("Wishlist cleared", {
        description: "All items removed from wishlist",
      });

      return true;
    } catch (error: any) {
      toast.error("Failed to clear wishlist", {
        description: error.data?.message || "Please try again",
      });
      return false;
    }
  };

  /**
   * Check if a product is in the wishlist
   */
  const isInWishlist = (productId: string): boolean => {
    return (
      wishlist?.items?.some((item) => item.productId === productId) || false
    );
  };

  // Extract wishlist data or provide defaults
  const wishlist = wishlistData?.data || {
    items: [],
    totalItems: 0,
  };

  return {
    wishlist,
    isLoading,
    error,
    isAdding,
    isRemoving,
    isClearing,
    addToWishlist,
    removeFromWishlist,
    clearWishlist,
    isInWishlist,
    refetch,
  };
}
