import { baseApi } from "./baseApi";
import { getGuestWishlistId, setGuestWishlistId } from "@/lib/storage";

/**
 * Wishlist API endpoints
 * Handles both guest and authenticated user wishlist operations
 */
export const wishlistApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    /**
     * Get wishlist (guest or authenticated)
     */
    getWishlist: builder.query<ApiResponse<Wishlist>, void>({
      query: () => {
        const guestWishlistId = getGuestWishlistId();
        return {
          url: "/wishlist",
          method: "GET",
          params: guestWishlistId ? { guestWishlistId } : undefined,
        };
      },
      providesTags: ["Wishlist"],
    }),

    /**
     * Add item to wishlist
     * Automatically stores guestWishlistId if returned by backend
     */
    addToWishlist: builder.mutation<
      AddToWishlistResponse,
      AddToWishlistRequest
    >({
      query: (data) => {
        const guestWishlistId = getGuestWishlistId();
        return {
          url: "/wishlist/toggle",
          method: "POST",
          body: {
            ...data,
            ...(guestWishlistId && { guestWishlistId }),
          },
        };
      },
      async onQueryStarted(arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;

          // Store guest wishlist ID if returned (first time guest add)
          if (data.data.guestWishlistId) {
            setGuestWishlistId(data.data.guestWishlistId);
          }
        } catch (error) {
          console.error("Add to wishlist failed:", error);
        }
      },
      invalidatesTags: ["Wishlist"],
    }),

    /**
     * Remove item from wishlist
     */
    removeFromWishlist: builder.mutation<
      ApiResponse<Wishlist>,
      RemoveFromWishlistRequest
    >({
      query: (data) => {
        const guestWishlistId = getGuestWishlistId();
        return {
          url: "/wishlist/remove",
          method: "DELETE",
          body: {
            ...data,
            ...(guestWishlistId && { guestWishlistId }),
          },
        };
      },
      invalidatesTags: ["Wishlist"],
    }),

    /**
     * Clear entire wishlist
     */
    clearWishlist: builder.mutation<ApiResponse<null>, void>({
      query: () => {
        const guestWishlistId = getGuestWishlistId();
        return {
          url: "/wishlist/clear",
          method: "DELETE",
          body: guestWishlistId ? { guestWishlistId } : undefined,
        };
      },
      invalidatesTags: ["Wishlist"],
    }),
  }),
});

export const {
  useGetWishlistQuery,
  useAddToWishlistMutation,
  useRemoveFromWishlistMutation,
  useClearWishlistMutation,
} = wishlistApi;
