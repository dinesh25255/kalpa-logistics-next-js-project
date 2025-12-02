// ============================================================================
// Product Types
// ============================================================================

/**
 * Product Variant
 */
export interface ProductVariant {
  _id?: string;
  sku: string;
  colors: string;
  sizes: string;
  price: number;
  stock: number;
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
  categories: string[];
  brandId?: string;
  images: string[];
  colors: string[];
  sizes: string[];
  variants: ProductVariant[];
  inventoryStatus: "in_stock" | "out_of_stock" | "preorder";
  stockQuantity: number;
  status: "draft" | "active" | "archived";
  seo: ProductSEO;
  createdAt: string;
  updatedAt: string;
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
  status: "draft" | "active" | "archived";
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
  hexCode: string;
}

export interface ProductSize {
  _id: string;
  name: string;
  code: string;
}
