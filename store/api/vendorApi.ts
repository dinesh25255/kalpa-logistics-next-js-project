import { baseApi } from "./baseApi";
import {
  VendorRegistrationResponse,
  VendorListResponse,
  VendorProfileResponse,
  VendorStatusUpdateRequest,
  VendorStatusUpdateResponse,
  VendorDeleteResponse,
} from "@/types/vendor";

export const vendorApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Register/Create Vendor
    registerVendor: builder.mutation<VendorRegistrationResponse, FormData>({
      query: (formData) => ({
        url: "/vendors",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["User", "Vendor"],
    }),

    // Get All Vendors (with pagination)
    getVendors: builder.query<
      VendorListResponse,
      { page?: number; limit?: number; search?: string }
    >({
      query: ({ page = 1, limit = 10, search }) => ({
        url: "/vendors",
        method: "GET",
        params: { page, limit, search },
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.data.vendors.map(({ _id }) => ({
                type: "Vendor" as const,
                id: _id,
              })),
              { type: "Vendor", id: "LIST" },
            ]
          : [{ type: "Vendor", id: "LIST" }],
    }),

    // Get Vendor by ID (Profile/Detail)
    getVendorById: builder.query<VendorProfileResponse, string>({
      query: (id) => ({
        url: `/vendors/${id}`,
        method: "GET",
      }),
      providesTags: (result, error, id) => [{ type: "Vendor", id }],
    }),

    // Update Vendor (Full update)
    updateVendor: builder.mutation<
      VendorRegistrationResponse,
      { id: string; formData: FormData }
    >({
      query: ({ id, formData }) => ({
        url: `/vendors/${id}`,
        method: "PUT",
        body: formData,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: "Vendor", id },
        { type: "Vendor", id: "LIST" },
      ],
    }),

    // Update Vendor Status
    updateVendorStatus: builder.mutation<
      VendorStatusUpdateResponse,
      { id: string; data: VendorStatusUpdateRequest }
    >({
      query: ({ id, data }) => ({
        url: `/vendors/${id}/status`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: "Vendor", id },
        { type: "Vendor", id: "LIST" },
      ],
    }),

    // Delete Vendor
    deleteVendor: builder.mutation<VendorDeleteResponse, string>({
      query: (id) => ({
        url: `/vendors/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (result, error, id) => [
        { type: "Vendor", id },
        { type: "Vendor", id: "LIST" },
      ],
    }),

    // get vendor profile
    getVendorProfile: builder.query<VendorProfileResponse, void>({
      query: () => ({
        url: `/vendors/me`,
        method: "GET",
      }),
      providesTags: (result) =>
        result
          ? [{ type: "Vendor", id: result.data._id }]
          : [{ type: "Vendor", id: "PROFILE" }],
    }),
  }),
});

export const {
  useRegisterVendorMutation,
  useGetVendorsQuery,
  useGetVendorByIdQuery,
  useUpdateVendorMutation,
  useUpdateVendorStatusMutation,
  useDeleteVendorMutation,
  useGetVendorProfileQuery,
} = vendorApi;
