/**
 * Product Form Helper Utilities
 * Reusable functions for product form operations
 */

/**
 * Generate slug from title
 */
export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "") // Remove special characters
    .replace(/\s+/g, "-") // Replace spaces with hyphens
    .replace(/-+/g, "-") // Replace multiple hyphens with single
    .replace(/^-+|-+$/g, ""); // Remove leading/trailing hyphens
}

/**
 * Calculate total stock from variants
 */
export function calculateTotalStock(
  variants: Array<{ stock: number }>
): number {
  return variants.reduce((total, variant) => total + (variant.stock || 0), 0);
}

/**
 * Validate image file
 */
export function validateImageFile(file: File): {
  valid: boolean;
  error?: string;
} {
  const maxSize = 5 * 1024 * 1024; // 5MB
  const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

  if (!allowedTypes.includes(file.type)) {
    return {
      valid: false,
      error: "Only JPG, PNG, and WebP images are allowed",
    };
  }

  if (file.size > maxSize) {
    return {
      valid: false,
      error: "Image size must be less than 5MB",
    };
  }

  return { valid: true };
}

/**
 * Format price for display
 */
export function formatPrice(price: number | undefined): string {
  if (!price) return "0.00";
  return price.toFixed(2);
}

/**
 * Check for duplicate SKUs in variants
 */
export function hasDuplicateSKUs(variants: Array<{ sku: string }>): boolean {
  const skus = variants.map((v) => v.sku).filter(Boolean);
  return skus.length !== new Set(skus).size;
}

/**
 * Get duplicate SKUs
 */
export function getDuplicateSKUs(variants: Array<{ sku: string }>): string[] {
  const skus = variants.map((v) => v.sku).filter(Boolean);
  const duplicates = skus.filter((sku, index) => skus.indexOf(sku) !== index);
  return Array.from(new Set(duplicates));
}

/**
 * Autosave draft to localStorage
 */
export function saveDraft(data: any): void {
  try {
    localStorage.setItem("product_draft", JSON.stringify(data));
    localStorage.setItem("product_draft_timestamp", Date.now().toString());
  } catch (error) {
    console.error("Failed to save draft:", error);
  }
}

/**
 * Load draft from localStorage
 */
export function loadDraft(): any | null {
  try {
    const draft = localStorage.getItem("product_draft");
    const timestamp = localStorage.getItem("product_draft_timestamp");

    if (!draft || !timestamp) return null;

    // Check if draft is less than 24 hours old
    const draftAge = Date.now() - parseInt(timestamp);
    const maxAge = 24 * 60 * 60 * 1000; // 24 hours

    if (draftAge > maxAge) {
      clearDraft();
      return null;
    }

    return JSON.parse(draft);
  } catch (error) {
    console.error("Failed to load draft:", error);
    return null;
  }
}

/**
 * Clear draft from localStorage
 */
export function clearDraft(): void {
  try {
    localStorage.removeItem("product_draft");
    localStorage.removeItem("product_draft_timestamp");
  } catch (error) {
    console.error("Failed to clear draft:", error);
  }
}
