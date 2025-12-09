import {
  createApi,
  fetchBaseQuery,
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";
import type { RootState } from "../store";
import { updateAccessToken, logout } from "../slices/authSlice";
import { Mutex } from "async-mutex";
import { environment } from "../../lib/environments";

// Constants
const API_BASE_URL = environment.baseUrl;

// Mutex to prevent multiple simultaneous refresh attempts
const mutex = new Mutex();

/**
 * Base query with authentication headers
 * Automatically injects access token from Redux state
 */
const baseQuery = fetchBaseQuery({
  baseUrl: API_BASE_URL,
  credentials: "include", // Include cookies for refresh token
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).auth?.accessToken;

    // Check for skip auth header
    if (headers.has("X-Skip-Auth")) {
      headers.delete("X-Skip-Auth");
      return headers;
    }

    // Set content type
    if (!headers.has("Content-Type")) {
      headers.set("Content-Type", "application/json");
    }

    // Set accept header
    headers.set("Accept", "application/json");

    // Inject authorization token if available
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }

    return headers;
  },
});

/**
 * Base query with automatic token refresh
 * Intercepts 401 errors and attempts to refresh the access token
 * If refresh fails, logs out the user
 */
const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  // Wait for any ongoing token refresh to complete
  await mutex.waitForUnlock();

  // Try the initial request
  let result = await baseQuery(args, api, extraOptions);

  // Check if we got a 410 refresh token failed error
  if (result.error && result.error.status === 401) {
    // Check if mutex is already locked (another request is refreshing)
    if (!mutex.isLocked()) {
      const release = await mutex.acquire();

      try {
        const state = api.getState() as RootState;
        const refreshToken = state.auth?.refreshToken;

        if (!refreshToken) {
          // No refresh token available, logout with 410 status
          api.dispatch(logout({ statusCode: 410 }));
          return result;
        }

        // Try to refresh the token
        const refreshResult = await baseQuery(
          {
            url: "/auth/refresh-token",
            method: "POST",
            body: { refreshToken },
            headers: { "X-Skip-Auth": "true" },
          },
          api,
          extraOptions
        );

        // Check if refresh token request failed (e.g., refresh token expired)
        if (refreshResult.error && refreshResult.error.status === 410) {
          // Refresh token is invalid or expired, logout user with 410 status
          api.dispatch(logout({ statusCode: 410 }));
        } else {
          const refreshData = refreshResult.data as RefreshTokenResponse;

          if (refreshData?.success && refreshData?.data?.accessToken) {
            // Store the new access token
            api.dispatch(updateAccessToken(refreshData.data.accessToken));

            // Retry the original request with new token
            result = await baseQuery(args, api, extraOptions);
          } else {
            // Refresh failed, logout user with 410 status
            api.dispatch(logout({ statusCode: 410 }));
          }
        }
      } finally {
        release();
      }
    } else {
      // Wait for the ongoing refresh to complete, then retry
      await mutex.waitForUnlock();
      result = await baseQuery(args, api, extraOptions);
    }
  }

  return result;
};

/**
 * Base RTK Query API
 * All other API slices will inject endpoints into this base API
 */
export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithReauth,
  tagTypes: [
    "User",
    "Product",
    "Cart",
    "Wishlist",
    "Order",
    "Category",
    "Brand",
    "Color",
    "Size",
    "Vendor",
    "Review",
    "Campaign",
    "Coupon",
    "Province",
    "District",
    "City",
    "ProductColor",
    "ProductSize",
  ],
  endpoints: () => ({}),
});

/**
 * Export hooks for usage in components
 * Additional endpoint hooks will be exported from their respective API slices
 */
export const {} = baseApi;
