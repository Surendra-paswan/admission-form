import { z } from "zod";

export const declarationSchema = z.object({
  agree: z.boolean().refine((v) => v === true, "You must accept the declaration"),
  place: z.string().min(1, "Place is required"),
  date: z.string().min(1),
});