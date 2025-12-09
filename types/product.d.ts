// ============================================================================
// Product Types
// ============================================================================

/**
 * Product Variant
 */
export interface ProductVariant {
  _id: string;
  sku: string;
  colors?: string; // ID reference to ProductColor
  sizes?: string; // ID reference to ProductSize
  price: number;
  stock: number;
  reservedStock?: number;
  barcode?: string;
  images?: string[];
}

/**
 * Product SEO
 */
export interface ProductSEO {
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string[];
}

/**
 * Complete Product
 */
export interface Product {
  _id: string;
  title: string;
  slug: string;
  description: string;
  shortDescription?: string;
  price: number;
  comparePrice?: number;
  costPrice?: number;
  sku?: string;
  barcode?: string;
  tags: string[];
  categories: Category[]; // Populated
  brandId?: Brand | string; // Can be populated or ID
  images: string[];
  colors: ProductColor[]; // Populated
  sizes: ProductSize[]; // Populated
  variants: ProductVariant[];
  inventoryStatus: "in_stock" | "out_of_stock" | "preorder";
  stockQuantity: number;
  availableStock?: number;
  reservedStock?: number;
  lowStockThreshold?: number;
  status: "draft" | "active" | "archived" | "pending" | "approved" | "rejected";
  seo: ProductSEO;
  createdAt: string;
  updatedAt: string;
  vendorId?: {
    _id: string;
    name: string;
    slug: string;
  };
}

/**
 * Product Create Request (matches API payload)
 */
export interface ProductCreateRequest {
  title: string;
  slug?: string;
  description: string;
  shortDescription?: string;
  price: number;
  comparePrice?: number;
  costPrice?: number;
  sku?: string;
  barcode?: string;
  tags: string[];
  categories: string[];
  brandId?: string;
  images: string[];
  colors: string[];
  sizes: string[];
  variants: ProductVariant[];
  inventoryStatus: "in_stock" | "out_of_stock" | "preorder";
  stockQuantity: number;
  availableStock?: number;
  lowStockThreshold?: number;
  status: "draft" | "active" | "archived"; // creation usually doesn't allow specific admin statuses
  saveAsDraft?: boolean;
  seo: ProductSEO;
}

/**
 * Product List Response
 */
export interface ProductListResponse {
  products: Product[];
  total: number;
  page: number;
  limit: number;
}

/**
 * Product Query Parameters
 */
export interface ProductQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  vendorId?: string;
  categoryId?: string;
  minPrice?: number;
  maxPrice?: number;
  status?: string;
}

// ============================================================================
// Category, Brand, Color, Size Types
// ============================================================================

export interface Category {
  _id: string;
  name: string;
  slug: string;
  parentId?: string;
}

export interface Brand {
  _id: string;
  name: string;
  slug: string;
  logo?: string;
}

export interface ProductColor {
  _id: string;
  name: string;
  hexValue?: string; // Changed from hexCode to hexValue based on API response
  hexCode?: string; // Keeping for backward compatibility if needed
}

export interface ProductSize {
  _id: string;
  title: string; // Changed from name to title based on API response
  name?: string; // Keeping for backward compatibility
  code?: string;
}
