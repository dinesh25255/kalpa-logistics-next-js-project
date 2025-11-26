// ============================================================================
// API Response & Error Types
// ============================================================================

/**
 * Standard API response wrapper used across all endpoints
 */
interface ApiResponse<T = any> {
  statusCode: number;
  data: T;
  message: string;
  success: boolean;
}

/**
 * Standard API error response structure
 */
interface ApiError {
  statusCode: number;
  data: null;
  message: string;
  success: false;
  errors?: any[];
}

// ============================================================================
// User Types
// ============================================================================

/**
 * User wallet information
 */
interface UserWallet {
  balance: number;
  pendingBalance: number;
  currency: string;
}

/**
 * Complete user object as returned from API
 */
interface User {
  _id: string;
  name: string;
  email: string;
  role: "customer" | "vendor" | "admin";
  roles: string[];
  status: "active" | "inactive" | "suspended";
  wallets: UserWallet;
  followersCount: number;
  followingCount: number;
  avatar?: string;
  lastLogin?: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

// ============================================================================
// Authentication Types
// ============================================================================

/**
 * Registration request payload
 */
interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  role: "customer" | "vendor" | "admin";
}

/**
 * Registration response data
 */
interface RegisterResponseData {
  user: User;
  accessToken: string;
}

/**
 * Complete registration response
 */
type RegisterResponse = ApiResponse<RegisterResponseData>;

/**
 * Login request payload
 */
interface LoginRequest {
  email: string;
  password: string;
}

/**
 * Login response data (same structure as register)
 */
interface LoginResponseData {
  user: User;
  accessToken: string;
}

/**
 * Complete login response
 */
type LoginResponse = ApiResponse<LoginResponseData>;

/**
 * Refresh token request payload
 */
interface RefreshTokenRequest {
  refreshToken: string;
}

/**
 * Refresh token response data
 */
interface RefreshTokenResponseData {
  accessToken: string;
}

/**
 * Complete refresh token response
 */
type RefreshTokenResponse = ApiResponse<RefreshTokenResponseData>;

/**
 * Logout request (if needed)
 */
interface LogoutRequest {
  refreshToken?: string;
}

// ============================================================================
// Redux State Types
// ============================================================================

/**
 * Authentication state in Redux store
 */
interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
}

// ============================================================================
// RTK Query Error Types
// ============================================================================

/**
 * RTK Query error format
 */
interface RtkQueryError {
  status: number;
  data: ApiError;
}
