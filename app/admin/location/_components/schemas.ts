import { z } from "zod";

export const provinceSchema = z.object({
  title: z.string().min(1, "Title is required"),
  code: z.string().min(1, "Code is required"),
});

export type ProvinceFormValues = z.infer<typeof provinceSchema>;

export const districtSchema = z.object({
  title: z.string().min(1, "Title is required"),
  provinceId: z.string().min(1, "Province is required"),
});

export type DistrictFormValues = z.infer<typeof districtSchema>;

export const citySchema = z.object({
  title: z.string().min(1, "Title is required"),
  districtId: z.string().min(1, "District is required"),
  postalCode: z.string().min(1, "Postal Code is required"),
});

export type CityFormValues = z.infer<typeof citySchema>;
