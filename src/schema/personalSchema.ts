import { z } from "zod";

export const personalSchema = z.object({
  photo: z.any().optional(),
  firstName: z.string().min(1, "First name is required"),
  middleName: z.string().optional(),
  lastName: z.string().min(1, "Last name is required"),
  dob: z.string().min(1, "Date of birth is required"),
  placeOfBirth: z.string().optional(),
  nationality: z.string().min(1, "Nationality is required"),
  citizenshipNumber: z.string().min(1, "Citizenship number is required"),
  citizenshipIssueDate: z.string().min(1, "Issue date is required"),
  citizenshipIssueDistrict: z.string().min(1, "Issue district is required"),
  email: z.string().email("Invalid email"),
  alternateEmail: z.string().email().optional().or(z.literal("")),
  primaryMobile: z.string().regex(/^9[78]\d{8}$/, "Invalid Nepali mobile number"),
  secondaryMobile: z.string().regex(/^9[78]\d{8}$/, "Invalid mobile").optional().or(z.literal("")),
  emergencyName: z.string().min(1),
  emergencyRelation: z.string().min(1),
  emergencyNumber: z.string().regex(/^9[78]\d{8}$/, "Invalid emergency number"),
  gender: z.enum(["Male", "Female", "Other"]),
  bloodGroup: z.string().optional(),
  maritalStatus: z.string().optional(),
  religion: z.string().optional(),
  ethnicity: z.string().min(1, "Ethnicity is required"),
  disability: z.string().optional(),
  disabilityType: z.string().optional(),
  disabilityPercentage: z.string().optional(),
}).refine((data) => {
  if (data.disability && data.disability !== "None") {
    return data.disabilityType && data.disabilityPercentage;
  }
  return true;
}, { message: "Disability details required", path: ["disabilityType"] });
