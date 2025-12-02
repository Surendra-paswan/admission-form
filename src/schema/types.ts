// src/schema/types.ts

import { z } from "zod";

import { personalSchema } from "./personalSchema";
import { addressSchema } from "./addressSchema";
import { parentSchema } from "./parentSchema";
import { academicSchema } from "./academicSchema";
import { financialSchema } from "./financialSchema";
import { extraSchema } from "./extraSchema";
import { declarationSchema } from "./declarationSchema";

export type PersonalData = z.infer<typeof personalSchema>;
export type AddressData = z.infer<typeof addressSchema>;
export type ParentData = z.infer<typeof parentSchema>;
export type AcademicData = z.infer<typeof academicSchema>;
export type FinancialData = z.infer<typeof financialSchema>;
export type ExtraData = z.infer<typeof extraSchema>;
export type DeclarationData = z.infer<typeof declarationSchema>;

export type CompleteFormData =
  PersonalData &
  AddressData &
  ParentData &
  AcademicData &
  FinancialData &
  ExtraData &
  DeclarationData;