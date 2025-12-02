"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { financialSchema } from "@/schema/financialSchema";
import { extraSchema } from "@/schema/extraSchema";
import { type FinancialData, type ExtraData } from "@/schema/types";
import { useFormStore } from "@/store/useFormStore";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";
import { Button } from "../ui/Button";
import { useState } from "react";
import { toast } from "sonner";


const combinedSchema = financialSchema.and(extraSchema);
type CombinedData = z.infer<typeof combinedSchema>;

export default function Step5_FinancialExtraForm() {
  const { data, updateData, nextStep } = useFormStore();
  const [interests, setInterests] = useState<string[]>((data as any).interests || []);
  const [awards, setAwards] = useState<any[]>((data as any).awards || []);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CombinedData>({
    resolver: zodResolver(combinedSchema),
    defaultValues: data,
  });

  const feeCategory = watch("feeCategory");

  
  const onSubmitError = (errors: any) => {
    console.error("Validation Errors:", errors);
    toast.error("all field is required");
  };

  const onSubmit = (formData: CombinedData) => {
    updateData({ ...formData, interests, awards });
    nextStep();
  };

  return (
    <form id="step-5-form" onSubmit={handleSubmit(onSubmit,onSubmitError)} className="space-y-8">
      <h2 className="text-2xl font-semibold mb-6">5. Financial & Extra Details</h2>

      <div className="bg-green-50 p-6 rounded-lg">
        <h3 className="font-bold mb-4">Financial Details</h3>
        <Select label="Fee Category *" options={["Regular", "Self-Financed", "Scholarship", "Quota"]} {...register("feeCategory")} />

        {feeCategory === "Scholarship" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <Input label="Type *" {...register("scholarship.type")} />
            <Input label="Provider *" {...register("scholarship.provider")} />
            <Input label="Amount *" {...register("scholarship.amount")} />
          </div>
        )}
      </div>

      <div className="bg-purple-50 p-6 rounded-lg">
        <h3 className="font-bold mb-4">Extracurricular</h3>
        <div className="mb-4">
          <label className="block font-medium mb-2">Interests *</label>
          <div className="grid grid-cols-3 gap-3">
            {["Sports", "Music", "Debate", "Coding", "Arts", "Other"].map((item) => (
              <label key={item} className="flex items-center">
                <input
                  type="checkbox"
                  checked={interests.includes(item)}
                  onChange={(e) => {
                    if (e.target.checked) setInterests([...interests, item]);
                    else setInterests(interests.filter((i) => i !== item));
                  }}
                  className="mr-2"
                />
                {item}
              </label>
            ))}
          </div>
        </div>

        <Select label="Hosteller/Day Scholar *" options={["Hosteller", "Day Scholar"]} {...register("hostel")} />
      </div>
    </form>
  );
}