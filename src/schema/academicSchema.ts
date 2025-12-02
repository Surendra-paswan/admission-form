import { z } from "zod";

const qualificationSchema = z.object({
  level: z.string().min(1),
  board: z.string().min(1),
  institution: z.string().min(1),
  passedYear: z.string().min(1),
  division: z.string().min(1),
  marksheet: z.any(),
});

export const academicSchema = z.object({
  current: z.object({
    faculty: z.string().min(1),
    program: z.string().min(1),
    level: z.string().min(1),
    // year: z.string().min(1),
    // semester: z.string().min(1),
    // section: z.string().min(1),
    rollNo: z.string().min(1),
    regNo: z.string().min(1),
    enrollDate: z.string().min(1),
    // status: z.string().min(1),
  }),
  previousQualifications: z.array(qualificationSchema).min(1, "At least one qualification required"),
  documents: z.object({
    photo: z.any(),
    signature: z.any(),
    citizenship: z.any(),
    characterCert: z.any().optional(),
  }),
});