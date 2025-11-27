import { z } from "zod";

export const categorySchema = z.object({
  name: z.string().min(1, "Name is required"),
  slug: z
    .string()
    .min(1, "Slug is required")
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Invalid slug format (only lowercase letters, numbers, and hyphens)"
    ),
  description: z.string().optional(),
  parentId: z.string().nullable().optional(),
});

export type CategoryFormValues = z.infer<typeof categorySchema>;
