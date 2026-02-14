import { z } from "zod";

export const adminLoginSchema = z.object({
  mobile: z.string().regex(/^\d{10}$/, "Mobile number must be 10 digits"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export type AdminLoginValues = z.infer<typeof adminLoginSchema>;
