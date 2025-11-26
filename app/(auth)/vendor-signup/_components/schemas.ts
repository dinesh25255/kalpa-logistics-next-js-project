import { z } from "zod";

// Step 1: Signup Schema
export const signupSchema = z
  .object({
    name: z.string().min(3, "Name must be at least 3 characters"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

// Step 2: Store Information Schema
export const storeInfoSchema = z.object({
  businessName: z.string().min(3, "Business name is required"),
  businessEmail: z.string().email("Invalid business email"),
  phone: z.string().min(10, "Valid phone number is required"),
  address: z.string().min(10, "Complete address is required"),
  registrationNumber: z.string().min(3, "Registration number is required"),
  taxNumber: z.string().min(3, "Tax number is required"),
});

// Type exports
export type SignupFormData = z.infer<typeof signupSchema>;
export type StoreInfoFormData = z.infer<typeof storeInfoSchema>;
