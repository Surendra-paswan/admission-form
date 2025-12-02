import { z } from "zod";

const awardSchema = z.object({
  title: z.string().min(1),
  organization: z.string().min(1),
  year: z.string().min(1),
});

export const extraSchema = z.object({
  interests: z.array(z.string()).min(1, "Select at least one interest"),
  otherInterest: z.string().optional(),
  awards: z.array(awardSchema).optional(),
  hostel: z.enum(["Hosteller", "Day Scholar"]),
  transport: z.string().optional(),
});