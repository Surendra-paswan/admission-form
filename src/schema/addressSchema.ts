import { z } from "zod";

export const addressSchema = z.object({
  permanent: z.object({
    province: z.string().min(1, "Province is required"),
    district: z.string().min(1, "District is required"),
    municipality: z.string().min(1, "Municipality/VDC is required"),
    ward: z.string().min(1, "Ward number is required"),
    tole: z.string().min(1, "Tole/Street is required"),
    houseNo: z.string().optional(),
  }),
  sameAsPermanent: z.boolean().optional(),
  temporary: z.object({
    province: z.string(),
    district: z.string(),
    municipality: z.string(),
    ward: z.string(),
    tole: z.string(),
    houseNo: z.string(),
  }).optional(),
}).refine((data) => {
  if (!data.sameAsPermanent) {
    return data.temporary && data.temporary.province && data.temporary.district;
  }
  return true;
}, { message: "Temporary address required", path: ["temporary.province"] });