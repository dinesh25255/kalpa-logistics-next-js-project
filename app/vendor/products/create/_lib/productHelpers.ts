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
 * Generate variant SKU from product title, color, and/or size
 * Handles cases where only color, only size, or both are provided
 */
export function generateVariantSKU(
  productTitle: string,
  colorName?: string,
  sizeName?: string
): string {
  const sanitize = (text: string) =>
    text
      .toUpperCase()
      .trim()
      .replace(/[^\w\s]/g, "") // Remove special characters
      .replace(/\s+/g, "-"); // Replace spaces with hyphens

  const parts: string[] = [];

  // Always add product title
  parts.push(sanitize(productTitle));

  // Add color if provided
  if (colorName) {
    parts.push(sanitize(colorName));
  }

  // Add size if provided
  if (sizeName) {
    parts.push(sanitize(sizeName));
  }

  return parts.join("-");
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

/**
 * Get root/parent category ID from a category path
 * Extracts the first category ID from the path string
 */
export function getRootCategoryId(categoryPath: string): string {
  if (!categoryPath) return "";
  // Path format is like: "rootId/childId/grandchildId"
  const parts = categoryPath.split("/");
  return parts[0] || "";
}

/**
 * Find category by ID in hierarchical category tree
 */
export function findCategoryById(
  categories: any[],
  categoryId: string
): any | null {
  for (const category of categories) {
    if (category._id === categoryId) {
      return category;
    }
    if (category.children && category.children.length > 0) {
      const found = findCategoryById(category.children, categoryId);
      if (found) return found;
    }
  }
  return null;
}

/**
 * Get category breadcrumb path
 */
export function getCategoryBreadcrumb(
  categories: any[],
  categoryId: string
): string {
  const category = findCategoryById(categories, categoryId);
  if (!category) return "";

  // If path exists, parse it to create breadcrumb
  if (category.path) {
    const pathIds = category.path.split("/");
    const names: string[] = [];

    for (const id of pathIds) {
      const cat = findCategoryById(categories, id);
      if (cat) names.push(cat.name);
    }

    return names.join(" > ");
  }

  return category.name;
}

/**
 * Auto-generate SEO meta title from product information
 */
export function generateMetaTitle(
  productTitle: string,
  brandName?: string
): string {
  if (!productTitle) return "";

  let metaTitle = productTitle;

  // Add brand if available
  if (brandName) {
    metaTitle += ` | ${brandName}`;
  }

  // Truncate to 60 characters
  if (metaTitle.length > 60) {
    metaTitle = metaTitle.substring(0, 57) + "...";
  }

  return metaTitle;
}

/**
 * Auto-generate SEO meta description from product information
 */
export function generateMetaDescription(
  productTitle: string,
  description: string,
  price?: number,
  categoryName?: string
): string {
  if (!productTitle && !description) return "";

  let metaDesc = "";

  // Start with short description or first part of description
  if (description) {
    metaDesc = description.substring(0, 120);
  } else {
    metaDesc = `Buy ${productTitle}`;
  }

  // Add price if available
  if (price && Number(price) > 0) {
    metaDesc += ` for $${Number(price).toFixed(2)}`;
  }

  // Add category if available
  if (categoryName) {
    metaDesc += ` in ${categoryName}`;
  }

  metaDesc += ". Shop now!";

  // Truncate to 160 characters
  if (metaDesc.length > 160) {
    metaDesc = metaDesc.substring(0, 157) + "...";
  }

  return metaDesc;
}
