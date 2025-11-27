import { baseApi } from "./baseApi";
import { setCredentials, setRefreshToken } from "../slices/authSlice";
import {
  clearAllGuestTokens,
  getGuestCartId,
  getGuestWishlistId,
} from "@/lib/storage";

/**
 * Authentication API Slice
 * Handles all authentication-related endpoints
 */
export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    /**
     * Register a new user
     * @param credentials - User registration data
     * @returns User object and access token
     */
    register: builder.mutation<RegisterResponse, RegisterRequest>({
      query: (credentials) => {
        // Include guest tokens for merging cart/wishlist
        const guestCartId = getGuestCartId();
        const guestWishlistId = getGuestWishlistId();

        return {
          url: "/auth/register",
          method: "POST",
          body: {
            ...credentials,
            ...(guestCartId && { guestCartId }),
            ...(guestWishlistId && { guestWishlistId }),
          },
        };
      },
      async onQueryStarted(arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;

          // Extract refresh token from cookie if available
          const refreshToken = extractRefreshTokenFromCookie();

          // Store credentials in Redux state
          dispatch(
            setCredentials({
              user: data.data.user,
              accessToken: data.data.accessToken,
              refreshToken: data.data.refreshToken || refreshToken || undefined,
            })
          );

          // Clear guest tokens (data merged on backend)
          clearAllGuestTokens();
        } catch (error) {
          console.error("Registration failed:", error);
        }
      },
      invalidatesTags: ["User", "Cart", "Wishlist"],
    }),

    /**
     * Login existing user
     * @param credentials - User login credentials
     * @returns User object and access token
     */
    login: builder.mutation<LoginResponse, LoginRequest>({
      query: (credentials) => {
        // Include guest tokens for merging cart/wishlist
        const guestCartId = getGuestCartId();
        const guestWishlistId = getGuestWishlistId();

        return {
          url: "/auth/login",
          method: "POST",
          body: {
            ...credentials,
            ...(guestCartId && { guestCartId }),
            ...(guestWishlistId && { guestWishlistId }),
          },
        };
      },
      async onQueryStarted(arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;

          // Extract refresh token from cookie
          const refreshToken = extractRefreshTokenFromCookie();

          // Store credentials in Redux state
          dispatch(
            setCredentials({
              user: data.data.user,
              accessToken: data.data.accessToken,
              refreshToken: data.data.refreshToken || refreshToken || undefined,
            })
          );

          // Clear guest tokens (data merged on backend)
          clearAllGuestTokens();
        } catch (error) {
          console.error("Login failed:", error);
        }
      },
      invalidatesTags: ["User", "Cart", "Wishlist"],
    }),

    /**
     * Refresh access token using refresh token
     * @param refreshToken - The refresh token
     * @returns New access token
     */
    refreshToken: builder.mutation<RefreshTokenResponse, RefreshTokenRequest>({
      query: (payload) => ({
        url: "/auth/refresh-token",
        method: "POST",
        body: payload,
      }),
      // Token update is handled in baseApi reauth logic
    }),

    /**
     * Logout user
     * Clears session and invalidates refresh token on server
     */
    logout: builder.mutation<ApiResponse<null>, LogoutRequest | void>({
      query: (payload) => ({
        url: "/auth/logout",
        method: "POST",
        body: payload || {},
      }),
      async onQueryStarted(arg, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled;

          // Clear local auth state
          dispatch({ type: "auth/logout" });
        } catch (error) {
          // Even if logout fails on server, clear local state
          dispatch({ type: "auth/logout" });
        }
      },
      invalidatesTags: ["User"],
    }),

    /**
     * Get current user profile
     * Useful for verifying session or fetching updated user data
     */
    getCurrentUser: builder.query<ApiResponse<User>, void>({
      query: () => "/auth/me",
      providesTags: ["User"],
    }),
  }),
});

/**
 * Helper function to extract refresh token from cookies
 * The backend sets refreshToken as httpOnly cookie
 */
function extractRefreshTokenFromCookie(): string | null {
  if (typeof document === "undefined") return null;

  const cookies = document.cookie.split(";");
  for (const cookie of cookies) {
    const [name, value] = cookie.trim().split("=");
    if (name === "refreshToken") {
      return decodeURIComponent(value);
    }
  }
  return null;
}

// Export hooks for use in components
export const {
  useRegisterMutation,
  useLoginMutation,
  useRefreshTokenMutation,
  useLogoutMutation,
  useGetCurrentUserQuery,
  useLazyGetCurrentUserQuery,
} = authApi;
