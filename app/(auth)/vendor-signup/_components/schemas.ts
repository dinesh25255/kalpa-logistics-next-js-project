import { z } from "zod";

// Step 1: Basic & Contact Info
export const step1Schema = z.object({
  name: z.string().min(3, "Shop name is required"),
  slug: z
    .string()
    .min(3, "Slug is required")
    .regex(/^[a-z0-9-]+$/, "Slug must be lowercase, numbers, and hyphens only"),
  shopDescription: z
    .string()
    .min(10, "Description must be at least 10 characters"),
  contact: z.object({
    email: z.string().email("Invalid email"),
    phone: z.string().min(10, "Phone number is required"),
    address: z.string().min(5, "Address is required"),
  }),
});

// Step 2: Business & Location Details
export const step2Schema = z.object({
  businessInfo: z.object({
    registrationNumber: z.string().min(1, "Registration number is required"),
    taxId: z.string().min(1, "Tax ID is required"),
  }),
  provinceId: z.string().min(1, "Province is required"),
  districtId: z.string().min(1, "District is required"),
  cityId: z.string().min(1, "City is required"),
  fullAddress: z.string().min(5, "Full address is required"),
  shopEstablishedDate: z.string().min(1, "Established date is required"),
  shopCategoryId: z.string().min(1, "Shop category is required"),
});

// Step 3: Shop Media & Social Links
export const step3Schema = z.object({
  socialLinks: z.object({
    facebook: z.string().url("Invalid URL").optional().or(z.literal("")),
    tiktok: z.string().url("Invalid URL").optional().or(z.literal("")),
    instagram: z.string().url("Invalid URL").optional().or(z.literal("")),
    youtube: z.string().url("Invalid URL").optional().or(z.literal("")),
  }),
});

// Step 4: KYC & Settings
export const step4Schema = z.object({
  settings: z.object({
    commissionRate: z
      .number()
      .min(0, "Commission rate must be positive")
      .optional(),
  }),
  kyc: z.array(
    z.object({
      type: z.string(),
      status: z.string(),
    })
  ),
});

export type Step1FormData = z.infer<typeof step1Schema>;
export type Step2FormData = z.infer<typeof step2Schema>;
export type Step3FormData = z.infer<typeof step3Schema>;
export type Step4FormData = z.infer<typeof step4Schema>;

export const signupSchema = z
  .object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type SignupFormData = z.infer<typeof signupSchema>;
