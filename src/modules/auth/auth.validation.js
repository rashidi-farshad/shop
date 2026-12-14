import { z } from "zod";

export const registerValidation = z.object({
  firstName: z.string().trim().min(3).max(100).toLowerCase(),
  lastName: z.string().trim().min(3).max(100).toLowerCase(),
  email: z.string().trim().toLowerCase().pipe(z.email()),
  password: z.string().trim().min(8).max(150),
  phone: z.string().trim().min(10).max(12),
});

export const loginValidation = z.object({
  identifier: z.string().trim().min(1),
  password: z.string().trim().min(8).max(150),
});
