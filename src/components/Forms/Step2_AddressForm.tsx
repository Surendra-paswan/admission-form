"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { addressSchema } from "@/schema/addressSchema";
import { type AddressData } from "@/schema/types";
import { useFormStore } from "@/store/useFormStore";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";
import { provinces, districts, municipalities } from "@/schema/data";
import { useState } from "react";

export default function Step2_AddressForm() {
  const { data, updateData, nextStep } = useFormStore();
  const [sameAsPerm, setSameAsPerm] = useState(data.sameAsPermanent ?? false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<AddressData>({
    resolver: zodResolver(addressSchema),
    defaultValues: data,
  });

  const permProvince = watch("permanent.province") || "";
  const tempProvince = watch("temporary.province") || "";

  const onSubmit = (formData: AddressData) => {
    updateData({ ...formData, sameAsPermanent: sameAsPerm });
    nextStep();
  };

  return (
    <form id="step-2-form" onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <h2 className="text-2xl font-semibold mb-6">2. Address Details</h2>

      <div className="bg-gray-50 p-6 rounded-lg">
        <h3 className="font-semibold mb-4">Permanent Address</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select label="Province *" options={provinces} {...register("permanent.province")} error={errors.permanent?.province?.message} />
          <Select label="District *" options={districts[permProvince] || []} {...register("permanent.district")} error={errors.permanent?.district?.message} />
          <Select label="Municipality/VDC *" options={municipalities[watch("permanent.district") || ""] || []} {...register("permanent.municipality")} error={errors.permanent?.municipality?.message} />
          <Input label="Ward Number *" {...register("permanent.ward")} error={errors.permanent?.ward?.message} />
          <Input label="Tole/Street *" {...register("permanent.tole")} error={errors.permanent?.tole?.message} />
          <Input label="House Number" {...register("permanent.houseNo")} />
        </div>
      </div>

      <div className="flex items-center mb-4">
        <input type="checkbox" checked={sameAsPerm} onChange={(e) => setSameAsPerm(e.target.checked)} className="mr-2 h-5 w-5" />
        <label className="font-medium">Same as Permanent Address</label>
      </div>

      {!sameAsPerm && (
        <div className="bg-blue-50 p-6 rounded-lg">
          <h3 className="font-semibold mb-4">Temporary Address</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select label="Province" options={provinces} {...register("temporary.province")} />
            <Select label="District" options={districts[tempProvince] || []} {...register("temporary.district")} />
            <Select label="Municipality/VDC" options={municipalities[watch("temporary.district") || ""] || []} {...register("temporary.municipality")} />
            <Input label="Ward Number" {...register("temporary.ward")} />
            <Input label="Tole/Street" {...register("temporary.tole")} />
            <Input label="House Number" {...register("temporary.houseNo")} />
          </div>
        </div>
      )}
    </form>
  );
}