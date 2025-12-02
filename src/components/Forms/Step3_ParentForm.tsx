"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { parentSchema } from "@/schema/parentSchema";
import { type ParentData } from "@/schema/types";
import { useFormStore } from "@/store/useFormStore";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";

const incomeRanges = ["<5 Lakh", "5-10 Lakh", "10-20 Lakh", ">20 Lakh"];

export default function Step3_ParentForm() {
  const { data, updateData, nextStep } = useFormStore();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ParentData>({
    resolver: zodResolver(parentSchema),
    defaultValues: data,
  });

  const primaryContact = watch("primaryContact");

  const onSubmit = (formData: ParentData) => {
    updateData(formData);
    nextStep();
  };

  return (
    <form id="step-3-form" onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <h2 className="text-2xl font-semibold mb-6">3. Parent/Guardian Details</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-green-50 p-6 rounded-lg">
          <h3 className="font-bold mb-4">Father's Details</h3>
          <Input label="Full Name *" {...register("father.name")} error={errors.father?.name?.message} />
          <Input label="Occupation" {...register("father.occupation")} />
          <Input label="Mobile" {...register("father.mobile")} />
          <Input label="Email" type="email" {...register("father.email")} />
        </div>

        <div className="bg-pink-50 p-6 rounded-lg">
          <h3 className="font-bold mb-4">Mother's Details</h3>
          <Input label="Full Name *" {...register("mother.name")} error={errors.mother?.name?.message} />
          <Input label="Occupation" {...register("mother.occupation")} />
          <Input label="Mobile" {...register("mother.mobile")} />
          <Input label="Email" type="email" {...register("mother.email")} />
        </div>
      </div>

      <Select label="Primary Contact" options={["Father", "Mother", "Guardian"]} {...register("primaryContact")} />

      {primaryContact === "Guardian" && (
        <div className="bg-yellow-50 p-6 rounded-lg">
          <h3 className="font-bold mb-4">Legal Guardian</h3>
          <Input label="Full Name *" {...register("guardian.name")} />
          <Input label="Relation *" {...register("guardian.relation")} />
          <Input label="Mobile *" {...register("guardian.mobile")} />
        </div>
      )}

      <Select label="Annual Family Income *" options={incomeRanges} {...register("familyIncome")} error={errors.familyIncome?.message} />
    </form>
  );
}