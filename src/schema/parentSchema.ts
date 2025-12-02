import { z } from "zod";

export const parentSchema = z.object({
  father: z.object({
    name: z.string().min(1, "Father's name required"),
    occupation: z.string().optional(),
    designation: z.string().optional(),
    organization: z.string().optional(),
    mobile: z.string().regex(/^9[78]\d{8}$/, "Invalid mobile").or(z.literal("")),
    email: z.string().email().optional().or(z.literal("")),
  }),
  mother: z.object({
    name: z.string().min(1, "Mother's name required"),
    occupation: z.string().optional(),
    designation: z.string().optional(),
    organization: z.string().optional(),
    mobile: z.string().regex(/^9[78]\d{8}$/, "Invalid mobile").or(z.literal("")),
    email: z.string().email().optional().or(z.literal("")),
  }),
  guardian: z.object({
    name: z.string(),
    relation: z.string(),
    occupation: z.string().optional(),
    mobile: z.string().regex(/^9[78]\d{8}$/, "Invalid mobile").or(z.literal("")),
    email: z.string().email().optional().or(z.literal("")),
  }).optional(),
  familyIncome: z.string().min(1, "Family income required"),
  primaryContact: z.enum(["Father", "Mother", "Guardian"]).optional(),
}).refine((data) => {
  if (data.primaryContact === "Guardian") {
    return !!data.guardian?.name;
  }
  return true;
}, { message: "Guardian details required", path: ["guardian.name"] });