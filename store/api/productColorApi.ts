import { baseApi } from "./baseApi";
import {
  ProductColor,
  CreateProductColorRequest,
  UpdateProductColorRequest,
} from "@/types/productColor";

export const productColorApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProductColors: builder.query<ApiResponse<ProductColor[]>, void>({
      query: () => "/product-colors",
      providesTags: ["ProductColor"],
    }),
    getProductColorById: builder.query<ApiResponse<ProductColor>, string>({
      query: (id) => `/product-colors/${id}`,
      providesTags: (result, error, id) => [{ type: "ProductColor", id }],
    }),
    createProductColor: builder.mutation<
      ApiResponse<ProductColor>,
      CreateProductColorRequest
    >({
      query: (body) => ({
        url: "/product-colors",
        method: "POST",
        body,
      }),
      invalidatesTags: ["ProductColor"],
    }),
    updateProductColor: builder.mutation<
      ApiResponse<ProductColor>,
      UpdateProductColorRequest
    >({
      query: ({ id, ...body }) => ({
        url: `/product-colors/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["ProductColor"],
    }),
    deleteProductColor: builder.mutation<ApiResponse<null>, string>({
      query: (id) => ({
        url: `/product-colors/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["ProductColor"],
    }),
    toggleProductColorStatus: builder.mutation<
      ApiResponse<ProductColor>,
      string
    >({
      query: (id) => ({
        url: `/product-colors/${id}`,
        method: "PATCH",
      }),
      invalidatesTags: ["ProductColor"],
    }),
  }),
});

export const {
  useGetProductColorsQuery,
  useGetProductColorByIdQuery,
  useCreateProductColorMutation,
  useUpdateProductColorMutation,
  useDeleteProductColorMutation,
  useToggleProductColorStatusMutation,
} = productColorApi;
