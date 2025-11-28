import { z } from "zod";

export const colorSchema = z.object({
  name: z.string().min(1, "Name is required"),
  hexValue: z
    .string()
    .min(1, "Hex value is required")
    .regex(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/, "Invalid hex color code"),
});

export type ColorFormValues = z.infer<typeof colorSchema>;
