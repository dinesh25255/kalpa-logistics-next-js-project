import { toast } from "sonner";
import {
  useGetCartQuery,
  useAddToCartMutation,
  useRemoveFromCartMutation,
  useUpdateCartItemMutation,
  useClearCartMutation,
} from "@/store/api/cartApi";

/**
 * Custom hook for cart operations
 * Provides cart data and actions with optimistic updates and error handling
 */
export function useCart() {
  // Fetch cart data
  const { data: cartData, isLoading, error, refetch } = useGetCartQuery();

  // Mutations
  const [addToCartMutation, { isLoading: isAdding }] = useAddToCartMutation();
  const [removeFromCartMutation, { isLoading: isRemoving }] =
    useRemoveFromCartMutation();
  const [updateCartItemMutation, { isLoading: isUpdating }] =
    useUpdateCartItemMutation();
  const [clearCartMutation, { isLoading: isClearing }] = useClearCartMutation();

  /**
   * Add item to cart
   * Shows success toast and handles errors gracefully
   */
  const addToCart = async (product: {
    productId: string;
    name: string;
    price: number;
    image: string;
    quantity?: number;
  }) => {
    try {
      await addToCartMutation({
        productId: product.productId,
        quantity: product.quantity || 1,
      }).unwrap();

      toast.success("Added to cart!", {
        description: `${product.name} has been added to your cart`,
      });

      return true;
    } catch (error: any) {
      toast.error("Failed to add to cart", {
        description: error.data?.message || "Please try again",
      });
      return false;
    }
  };

  /**
   * Remove item from cart
   */
  const removeFromCart = async (itemId: string, itemName?: string) => {
    try {
      await removeFromCartMutation({ itemId }).unwrap();

      toast.success("Removed from cart", {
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
   * Update item quantity
   * If quantity is 0, removes the item
   */
  const updateQuantity = async (
    itemId: string,
    quantity: number,
    itemName?: string
  ) => {
    if (quantity < 1) {
      return removeFromCart(itemId, itemName);
    }

    try {
      await updateCartItemMutation({ itemId, quantity }).unwrap();
      return true;
    } catch (error: any) {
      toast.error("Failed to update quantity", {
        description: error.data?.message || "Please try again",
      });
      return false;
    }
  };

  /**
   * Clear entire cart
   */
  const clearCart = async () => {
    try {
      await clearCartMutation().unwrap();

      toast.success("Cart cleared", {
        description: "All items removed from cart",
      });

      return true;
    } catch (error: any) {
      toast.error("Failed to clear cart", {
        description: error.data?.message || "Please try again",
      });
      return false;
    }
  };

  // Extract cart data or provide defaults
  const cart = cartData?.data || {
    items: [],
    totalItems: 0,
    totalPrice: 0,
  };

  return {
    cart,
    isLoading,
    error,
    isAdding,
    isRemoving,
    isUpdating,
    isClearing,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    refetch,
  };
}
