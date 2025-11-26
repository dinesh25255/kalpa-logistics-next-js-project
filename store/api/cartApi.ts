import { baseApi } from "./baseApi";
import { getGuestCartId, setGuestCartId } from "@/lib/storage";

/**
 * Cart API endpoints
 * Handles both guest and authenticated user cart operations
 */
export const cartApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    /**
     * Get cart (guest or authenticated)
     */
    getCart: builder.query<ApiResponse<Cart>, void>({
      query: () => {
        const guestCartId = getGuestCartId();
        return {
          url: "/cart",
          method: "GET",
          params: guestCartId ? { guestCartId } : undefined,
        };
      },
      providesTags: ["Cart"],
    }),

    /**
     * Add item to cart
     * Automatically stores guestCartId if returned by backend
     */
    addToCart: builder.mutation<AddToCartResponse, AddToCartRequest>({
      query: (data) => {
        const guestCartId = getGuestCartId();
        return {
          url: "/cart/add",
          method: "POST",
          body: {
            ...data,
            ...(guestCartId && { guestCartId }),
          },
        };
      },
      async onQueryStarted(arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;

          // Store guest cart ID if returned (first time guest add)
          if (data.data.guestCartId) {
            setGuestCartId(data.data.guestCartId);
          }
        } catch (error) {
          console.error("Add to cart failed:", error);
        }
      },
      invalidatesTags: ["Cart"],
    }),

    /**
     * Update cart item quantity
     */
    updateCartItem: builder.mutation<ApiResponse<Cart>, UpdateCartItemRequest>({
      query: (data) => {
        const guestCartId = getGuestCartId();
        return {
          url: "/cart/update",
          method: "PUT",
          body: {
            ...data,
            ...(guestCartId && { guestCartId }),
          },
        };
      },
      invalidatesTags: ["Cart"],
    }),

    /**
     * Remove item from cart
     */
    removeFromCart: builder.mutation<ApiResponse<Cart>, RemoveFromCartRequest>({
      query: (data) => {
        const guestCartId = getGuestCartId();
        return {
          url: "/cart/remove",
          method: "DELETE",
          body: {
            ...data,
            ...(guestCartId && { guestCartId }),
          },
        };
      },
      invalidatesTags: ["Cart"],
    }),

    /**
     * Clear entire cart
     */
    clearCart: builder.mutation<ApiResponse<null>, void>({
      query: () => {
        const guestCartId = getGuestCartId();
        return {
          url: "/cart/clear",
          method: "DELETE",
          body: guestCartId ? { guestCartId } : undefined,
        };
      },
      invalidatesTags: ["Cart"],
    }),
  }),
});

export const {
  useGetCartQuery,
  useAddToCartMutation,
  useUpdateCartItemMutation,
  useRemoveFromCartMutation,
  useClearCartMutation,
} = cartApi;
