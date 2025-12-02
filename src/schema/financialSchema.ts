import { z } from "zod";

export const financialSchema = z.object({
  feeCategory: z.enum(["Regular", "Self-Financed", "Scholarship", "Quota"]),
  scholarship: z.object({
    type: z.string(),
    provider: z.string(),
    amount: z.string(),
  }).optional(),
  bank: z.object({
    holderName: z.string().min(1),
    bankName: z.string().min(1),
    accountNo: z.string().min(1),
    branch: z.string().optional(),
  }).optional(),
}).refine((data) => {
  if (data.feeCategory === "Scholarship") {
    return !!data.scholarship?.type;
  }
  return true;
}, { message: "Scholarship details required", path: ["scholarship.type"] });