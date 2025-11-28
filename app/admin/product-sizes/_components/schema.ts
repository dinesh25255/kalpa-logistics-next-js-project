import { z } from "zod";

export const sizeSchema = z.object({
  title: z.string().min(1, "Title is required"),
  categoryId: z.string().min(1, "Category is required"),
  standard: z.string().min(1, "Standard is required"),
});

export type SizeFormValues = z.infer<typeof sizeSchema>;
