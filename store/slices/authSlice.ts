import { createSlice, PayloadAction } from "@reduxjs/toolkit";

/**
 * Authentication State Interface
 * Manages user session, tokens, and authentication status
 */
interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
}

/**
 * Initial authentication state
 * Attempts to restore session from localStorage on app initialization
 */
const getInitialState = (): AuthState => {
  // Check if we're in browser environment
  if (typeof window !== "undefined") {
    try {
      const storedAuth = localStorage.getItem("auth");
      if (storedAuth) {
        const parsedAuth = JSON.parse(storedAuth);
        return {
          user: parsedAuth.user || null,
          accessToken: parsedAuth.accessToken || null,
          refreshToken: parsedAuth.refreshToken || null,
          isAuthenticated: !!parsedAuth.user && !!parsedAuth.accessToken,
        };
      }
    } catch (error) {
      console.error("Failed to parse stored auth:", error);
      localStorage.removeItem("auth");
    }
  }

  return {
    user: null,
    accessToken: null,
    refreshToken: null,
    isAuthenticated: false,
  };
};

/**
 * Auth Slice
 * Handles authentication state management with persistence
 */
const authSlice = createSlice({
  name: "auth",
  initialState: getInitialState(),
  reducers: {
    /**
     * Set user credentials after successful login/register
     * Automatically persists to localStorage
     */
    setCredentials: (
      state,
      action: PayloadAction<{
        user: User;
        accessToken: string;
        refreshToken?: string;
      }>
    ) => {
      state.user = action.payload.user;
      state.accessToken = action.payload.accessToken;
      if (action.payload.refreshToken) {
        state.refreshToken = action.payload.refreshToken;
      }
      state.isAuthenticated = true;

      // Persist to localStorage
      if (typeof window !== "undefined") {
        localStorage.setItem(
          "auth",
          JSON.stringify({
            user: action.payload.user,
            accessToken: action.payload.accessToken,
            refreshToken: action.payload.refreshToken || state.refreshToken,
          })
        );
      }
    },

    /**
     * Update access token after refresh
     * Maintains existing user data and refresh token
     */
    updateAccessToken: (state, action: PayloadAction<string>) => {
      state.accessToken = action.payload;

      // Update localStorage
      if (typeof window !== "undefined" && state.user) {
        localStorage.setItem(
          "auth",
          JSON.stringify({
            user: state.user,
            accessToken: action.payload,
            refreshToken: state.refreshToken,
          })
        );
      }
    },

    /**
     * Store refresh token (set via httpOnly cookie or explicit storage)
     */
    setRefreshToken: (state, action: PayloadAction<string>) => {
      state.refreshToken = action.payload;

      // Update localStorage
      if (typeof window !== "undefined" && state.user) {
        localStorage.setItem(
          "auth",
          JSON.stringify({
            user: state.user,
            accessToken: state.accessToken,
            refreshToken: action.payload,
          })
        );
      }
    },

    /**
     * Clear authentication state and localStorage
     * Called on logout or when refresh token expires
     * @param action.payload.statusCode - Optional HTTP status code (e.g., 410 for refresh token failure)
     */
    logout: (
      state,
      action: PayloadAction<{ statusCode?: number } | undefined>
    ) => {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.isAuthenticated = false;

      // Clear localStorage
      if (typeof window !== "undefined") {
        localStorage.removeItem("auth");
      }
    },

    /**
     * Update user data without changing tokens
     * Used when profile information changes
     */
    updateUser: (state, action: PayloadAction<Partial<User>>) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };

        // Update localStorage
        if (typeof window !== "undefined") {
          localStorage.setItem(
            "auth",
            JSON.stringify({
              user: state.user,
              accessToken: state.accessToken,
              refreshToken: state.refreshToken,
            })
          );
        }
      }
    },
  },
});

export const {
  setCredentials,
  updateAccessToken,
  setRefreshToken,
  logout,
  updateUser,
} = authSlice.actions;

export default authSlice.reducer;
