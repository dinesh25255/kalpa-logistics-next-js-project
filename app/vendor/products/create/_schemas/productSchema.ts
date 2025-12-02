import { z } from "zod";

/**
 * Product Variant Schema
 * Validates individual product variant data
 */
const variantSchema = z.object({
  sku: z.string().min(1, "Variant SKU is required"),
  colors: z.string().min(1, "Color is required"),
  sizes: z.string().min(1, "Size is required"),
  price: z.number().positive("Price must be positive"),
  stock: z.number().int().min(0, "Stock cannot be negative"),
  barcode: z.string().optional(),
  images: z.array(z.string()).optional(),
});

/**
 * SEO Schema
 * Validates SEO metadata fields with character limits
 */
const seoSchema = z.object({
  metaTitle: z
    .string()
    .max(60, "Meta title should be 60 characters or less")
    .optional(),
  metaDescription: z
    .string()
    .max(160, "Meta description should be 160 characters or less")
    .optional(),
  metaKeywords: z.array(z.string()).optional(),
});

/**
 * Main Product Schema
 * Complete validation for product creation/update
 */
export const productSchema = z
  .object({
    // Basic Information
    title: z
      .string()
      .min(3, "Title must be at least 3 characters")
      .max(200, "Title is too long"),
    slug: z
      .string()
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Invalid slug format")
      .optional()
      .or(z.literal("")),
    description: z
      .string()
      .min(10, "Description must be at least 10 characters"),
    shortDescription: z.string().optional(),

    // Pricing
    price: z.coerce.number().positive("Price must be greater than 0"),
    comparePrice: z.coerce.number().optional().or(z.literal("")),
    costPrice: z.coerce.number().optional().or(z.literal("")),

    // SKU & Barcode
    sku: z.string().optional(),
    barcode: z.string().optional(),

    // Categories & Classification
    tags: z.array(z.string()).default([]),
    categories: z.array(z.string()).min(1, "Select at least one category"),
    brandId: z.string().optional(),

    // Media (can be File objects or string URLs)
    images: z.array(z.any()).max(10, "Maximum 10 images allowed").default([]),

    // Attributes
    colors: z.array(z.string()).default([]),
    sizes: z.array(z.string()).default([]),

    // Variants
    hasVariants: z.boolean().default(false),
    variants: z.array(variantSchema).default([]),

    // Inventory
    inventoryStatus: z
      .enum(["in_stock", "out_of_stock", "preorder"])
      .default("in_stock"),
    stockQuantity: z.coerce
      .number()
      .int()
      .min(0, "Stock cannot be negative")
      .default(0),

    // Status
    status: z.enum(["draft", "active", "archived"]).default("draft"),

    // SEO
    seo: seoSchema.default({}),
  })
  .refine(
    (data) => {
      // If comparePrice is set, it should be >= price
      if (data.comparePrice && typeof data.comparePrice === "number") {
        return data.comparePrice >= data.price;
      }
      return true;
    },
    {
      message: "Compare price must be greater than or equal to price",
      path: ["comparePrice"],
    }
  )
  .refine(
    (data) => {
      // If has variants, variants array must not be empty
      if (data.hasVariants) {
        return data.variants.length > 0;
      }
      return true;
    },
    {
      message: "Add at least one variant or disable variants",
      path: ["variants"],
    }
  )
  .refine(
    (data) => {
      // Check for duplicate SKUs in variants
      if (data.hasVariants && data.variants.length > 0) {
        const skus = data.variants.map((v) => v.sku).filter(Boolean);
        const uniqueSkus = new Set(skus);
        return skus.length === uniqueSkus.size;
      }
      return true;
    },
    {
      message: "Variant SKUs must be unique",
      path: ["variants"],
    }
  );

/**
 * Infer TypeScript type from schema
 */
export type ProductFormValues = z.infer<typeof productSchema>;

/**
 * Default form values for new product
 */
export const defaultProductValues: ProductFormValues = {
  title: "",
  slug: "",
  description: "",
  shortDescription: "",
  price: 0,
  sku: "",
  barcode: "",
  tags: [],
  categories: [],
  brandId: "",
  images: [],
  colors: [],
  sizes: [],
  hasVariants: false,
  variants: [],
  inventoryStatus: "in_stock",
  stockQuantity: 0,
  status: "draft",
  seo: {
    metaTitle: "",
    metaDescription: "",
    metaKeywords: [],
  },
};
