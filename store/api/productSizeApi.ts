import { baseApi } from "./baseApi";
import {
  ProductSize,
  CreateProductSizeRequest,
  UpdateProductSizeRequest,
} from "@/types/productSize";

export const productSizeApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProductSizes: builder.query<ApiResponse<ProductSize[]>, void>({
      query: () => "/product-sizes",
      providesTags: ["ProductSize"],
    }),
    getProductSizeById: builder.query<ApiResponse<ProductSize>, string>({
      query: (id) => `/product-sizes/${id}`,
      providesTags: (result, error, id) => [{ type: "ProductSize", id }],
    }),
    createProductSize: builder.mutation<
      ApiResponse<ProductSize>,
      CreateProductSizeRequest
    >({
      query: (body) => ({
        url: "/product-sizes",
        method: "POST",
        body,
      }),
      invalidatesTags: ["ProductSize"],
    }),
    updateProductSize: builder.mutation<
      ApiResponse<ProductSize>,
      UpdateProductSizeRequest
    >({
      query: ({ id, ...body }) => ({
        url: `/product-sizes/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["ProductSize"],
    }),
    deleteProductSize: builder.mutation<ApiResponse<null>, string>({
      query: (id) => ({
        url: `/product-sizes/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["ProductSize"],
    }),
    toggleProductSizeStatus: builder.mutation<ApiResponse<ProductSize>, string>(
      {
        query: (id) => ({
          url: `/product-sizes/${id}`,
          method: "PATCH",
        }),
        invalidatesTags: ["ProductSize"],
      }
    ),
  }),
});

export const {
  useGetProductSizesQuery,
  useGetProductSizeByIdQuery,
  useCreateProductSizeMutation,
  useUpdateProductSizeMutation,
  useDeleteProductSizeMutation,
  useToggleProductSizeStatusMutation,
} = productSizeApi;
