/**
 * Client-side storage utilities
 * Handles guest cart/wishlist tokens and provides type-safe localStorage access
 */

const STORAGE_KEYS = {
  GUEST_CART_ID: "guestCartId",
  GUEST_WISHLIST_ID: "guestWishlistId",
} as const;

/**
 * Check if we're in browser environment
 */
const isBrowser = typeof window !== "undefined";

/**
 * Get guest cart ID from localStorage
 */
export function getGuestCartId(): string | null {
  if (!isBrowser) return null;
  try {
    return localStorage.getItem(STORAGE_KEYS.GUEST_CART_ID);
  } catch {
    return null;
  }
}

/**
 * Set guest cart ID in localStorage
 */
export function setGuestCartId(id: string): void {
  if (!isBrowser) return;
  try {
    localStorage.setItem(STORAGE_KEYS.GUEST_CART_ID, id);
  } catch (error) {
    console.error("Failed to set guest cart ID:", error);
  }
}

/**
 * Clear guest cart ID from localStorage
 */
export function clearGuestCartId(): void {
  if (!isBrowser) return;
  try {
    localStorage.removeItem(STORAGE_KEYS.GUEST_CART_ID);
  } catch (error) {
    console.error("Failed to clear guest cart ID:", error);
  }
}

/**
 * Get guest wishlist ID from localStorage
 */
export function getGuestWishlistId(): string | null {
  if (!isBrowser) return null;
  try {
    return localStorage.getItem(STORAGE_KEYS.GUEST_WISHLIST_ID);
  } catch {
    return null;
  }
}

/**
 * Set guest wishlist ID in localStorage
 */
export function setGuestWishlistId(id: string): void {
  if (!isBrowser) return;
  try {
    localStorage.setItem(STORAGE_KEYS.GUEST_WISHLIST_ID, id);
  } catch (error) {
    console.error("Failed to set guest wishlist ID:", error);
  }
}

/**
 * Clear guest wishlist ID from localStorage
 */
export function clearGuestWishlistId(): void {
  if (!isBrowser) return;
  try {
    localStorage.removeItem(STORAGE_KEYS.GUEST_WISHLIST_ID);
  } catch (error) {
    console.error("Failed to clear guest wishlist ID:", error);
  }
}

/**
 * Clear all guest tokens (called on login/register)
 */
export function clearAllGuestTokens(): void {
  clearGuestCartId();
  clearGuestWishlistId();
}
