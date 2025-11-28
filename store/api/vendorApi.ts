import { baseApi } from "./baseApi";
import { VendorRegistrationResponse } from "@/types/vendor";

export const vendorApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    registerVendor: builder.mutation<VendorRegistrationResponse, FormData>({
      query: (formData) => ({
        url: "/vendors", // Adjust endpoint if needed, assuming /vendors/register based on context
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["User"], // Invalidate User to refresh role status
    }),
  }),
});

export const { useRegisterVendorMutation } = vendorApi;
