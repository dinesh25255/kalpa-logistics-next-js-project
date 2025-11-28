import { baseApi } from "./baseApi";
import {
  Province,
  District,
  City,
  CreateProvinceRequest,
  UpdateProvinceRequest,
  CreateDistrictRequest,
  UpdateDistrictRequest,
  CreateCityRequest,
  UpdateCityRequest,
} from "@/types/location";

export const locationApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Provinces
    getProvinces: builder.query<ApiResponse<Province[]>, void>({
      query: () => "/locations/provinces",
      providesTags: ["Province"],
    }),
    createProvince: builder.mutation<
      ApiResponse<Province>,
      CreateProvinceRequest
    >({
      query: (body) => ({
        url: "/locations/provinces",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Province"],
    }),
    updateProvince: builder.mutation<
      ApiResponse<Province>,
      UpdateProvinceRequest
    >({
      query: ({ id, ...body }) => ({
        url: `/locations/provinces/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Province"],
    }),
    deleteProvince: builder.mutation<ApiResponse<null>, string>({
      query: (id) => ({
        url: `/locations/provinces/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Province"],
    }),

    // Districts
    getDistricts: builder.query<ApiResponse<District[]>, void>({
      query: () => "/locations/districts",
      providesTags: ["District"],
    }),
    createDistrict: builder.mutation<
      ApiResponse<District>,
      CreateDistrictRequest
    >({
      query: (body) => ({
        url: "/locations/districts",
        method: "POST",
        body,
      }),
      invalidatesTags: ["District"],
    }),
    updateDistrict: builder.mutation<
      ApiResponse<District>,
      UpdateDistrictRequest
    >({
      query: ({ id, ...body }) => ({
        url: `/locations/districts/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["District"],
    }),
    deleteDistrict: builder.mutation<ApiResponse<null>, string>({
      query: (id) => ({
        url: `/locations/districts/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["District"],
    }),
    getDistrictsByProvince: builder.query<ApiResponse<District[]>, string>({
      query: (provinceId) => `/locations/districts?provinceId=${provinceId}`,
      providesTags: ["District"],
    }),

    // Cities
    getCities: builder.query<ApiResponse<City[]>, void>({
      query: () => "/locations/cities",
      providesTags: ["City"],
    }),
    createCity: builder.mutation<ApiResponse<City>, CreateCityRequest>({
      query: (body) => ({
        url: "/locations/cities",
        method: "POST",
        body,
      }),
      invalidatesTags: ["City"],
    }),
    updateCity: builder.mutation<ApiResponse<City>, UpdateCityRequest>({
      query: ({ id, ...body }) => ({
        url: `/locations/cities/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["City"],
    }),
    deleteCity: builder.mutation<ApiResponse<null>, string>({
      query: (id) => ({
        url: `/locations/cities/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["City"],
    }),
    getCitiesByDistrict: builder.query<ApiResponse<City[]>, string>({
      query: (districtId) => `/locations/cities?districtId=${districtId}`,
      providesTags: ["City"],
    }),
  }),
});

export const {
  useGetProvincesQuery,
  useCreateProvinceMutation,
  useUpdateProvinceMutation,
  useDeleteProvinceMutation,
  useGetDistrictsQuery,
  useGetDistrictsByProvinceQuery,
  useCreateDistrictMutation,
  useUpdateDistrictMutation,
  useDeleteDistrictMutation,
  useGetCitiesQuery,
  useGetCitiesByDistrictQuery,
  useCreateCityMutation,
  useUpdateCityMutation,
  useDeleteCityMutation,
} = locationApi;
