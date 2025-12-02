import { baseApi } from "./baseApi";
import type { Product, ProductCreateRequest } from "@/types/product";

/**
 * Product API endpoints
 * Handles product CRUD operations
 * Note: Uses existing categoryApi, productColorApi, and productSizeApi for related data
 */
export const productApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Create Product
    createProduct: builder.mutation<ApiResponse<Product>, FormData>({
      query: (formData) => ({
        url: "/products",
        method: "POST",
        body: formData,
        // Don't set Content-Type header - let browser set it with boundary for FormData
        headers: {},
      }),
      invalidatesTags: [{ type: "Product", id: "LIST" }],
    }),

    // Get Product by ID (for edit mode)
    getProduct: builder.query<ApiResponse<Product>, string>({
      query: (id) => ({
        url: `/products/${id}`,
        method: "GET",
      }),
      providesTags: (result, error, id) => [{ type: "Product", id }],
    }),

    // Update Product
    updateProduct: builder.mutation<
      ApiResponse<Product>,
      { id: string; data: FormData }
    >({
      query: ({ id, data }) => ({
        url: `/products/${id}`,
        method: "PUT",
        body: data,
        headers: {},
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: "Product", id },
        { type: "Product", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useCreateProductMutation,
  useGetProductQuery,
  useUpdateProductMutation,
} = productApi;
