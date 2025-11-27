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
  refreshToken: string;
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
  refreshToken: string;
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

// ============================================================================
// Cart & Wishlist Types
// ============================================================================

/**
 * Product item in cart
 */
interface CartItem {
  _id: string;
  productId: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  variant?: {
    size?: string;
    color?: string;
  };
}

/**
 * Product item in wishlist
 */
interface WishlistItem {
  _id: string;
  productId: string;
  name: string;
  price: number;
  image: string;
  addedAt?: string;
}

/**
 * Cart data structure
 */
interface Cart {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  guestCartId?: string; // Only present for guest users
}

/**
 * Wishlist data structure
 */
interface Wishlist {
  items: WishlistItem[];
  totalItems: number;
  guestWishlistId?: string; // Only present for guest users
}

// ============================================================================
// Cart API Request/Response Types
// ============================================================================

/**
 * Add to cart request
 */
interface AddToCartRequest {
  productId: string;
  quantity?: number;
  guestCartId?: string; // For guests
}

/**
 * Add to cart response
 */
interface AddToCartResponse
  extends ApiResponse<{
    cart: Cart;
    guestCartId?: string; // Returned on first guest add
  }> {}

/**
 * Update cart item request
 */
interface UpdateCartItemRequest {
  itemId: string;
  quantity: number;
  guestCartId?: string;
}

/**
 * Remove from cart request
 */
interface RemoveFromCartRequest {
  itemId: string;
  guestCartId?: string;
}

/**
 * Get cart request
 */
interface GetCartRequest {
  guestCartId?: string; // For guests
}

// ============================================================================
// Wishlist API Request/Response Types
// ============================================================================

/**
 * Add to wishlist request
 */
interface AddToWishlistRequest {
  productId: string;
  guestWishlistId?: string;
}

/**
 * Add to wishlist response
 */
interface AddToWishlistResponse
  extends ApiResponse<{
    wishlist: Wishlist;
    guestWishlistId?: string;
  }> {}

/**
 * Remove from wishlist request
 */
interface RemoveFromWishlistRequest {
  itemId: string;
  guestWishlistId?: string;
}

/**
 * Get wishlist request
 */
interface GetWishlistRequest {
  guestWishlistId?: string;
}

// ============================================================================
// Extended Auth Types with Guest Token Support
// ============================================================================

/**
 * Login request with optional guest tokens for merging
 */
interface LoginRequestWithGuest extends LoginRequest {
  guestCartId?: string;
  guestWishlistId?: string;
}

/**
 * Register request with optional guest tokens for merging
 */
interface RegisterRequestWithGuest extends RegisterRequest {
  guestCartId?: string;
  guestWishlistId?: string;
}
