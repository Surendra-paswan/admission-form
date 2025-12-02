import { create } from "zustand";
import { CompleteFormData } from "@/schema/types";

type FormStore = {
  step: number;
  data: Partial<CompleteFormData>;
  nextStep: () => void;
  prevStep: () => void;
  updateData: (data: Partial<CompleteFormData>) => void;
  reset: () => void;
};

export const useFormStore = create<FormStore>((set) => ({
  step: 1,
  data: {},
  nextStep: () => set((state) => ({ step: state.step + 1 })),
  prevStep: () => set((state) => ({ step: Math.max(1, state.step - 1) })),
  updateData: (newData) => set((state) => ({ data: { ...state.data, ...newData } })),
  reset: () => set({ step: 1, data: {} }),
}));