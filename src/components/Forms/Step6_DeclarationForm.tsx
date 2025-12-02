"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { declarationSchema } from "@/schema/declarationSchema";
import { type DeclarationData } from "@/schema/types";
import { useFormStore } from "@/store/useFormStore";
import { Input } from "../ui/Input";

export default function Step6_DeclarationForm() {
  const { data, updateData } = useFormStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<DeclarationData>({
    resolver: zodResolver(declarationSchema),
    defaultValues: {
      date: new Date().toISOString().split("T")[0],
      ...data,
    },
  });

  const onSubmit = (formData: DeclarationData) => {
    const finalData = { ...(data as any), ...formData };
    updateData(formData);
    alert("Application Submitted Successfully!");
    console.log("Final Submitted Data:", finalData);
  };

  return (
    <form id="step-6-form" onSubmit={handleSubmit(onSubmit)} className="space-y-10">
      <h2 className="text-3xl font-bold text-center text-blue-700 mb-8">Declaration</h2>

      <div className="bg-blue-50 p-10 rounded-xl text-center border-2 border-blue-200">
        <p className="text-lg leading-8">
          I hereby declare that all the information provided is true and correct.
        </p>
        <label className="flex items-center justify-center mt-6 text-xl font-bold">
          <input type="checkbox" {...register("agree")} className="w-6 h-6 mr-3" />
          I Agree *
        </label>
        {errors.agree && <p className="text-red-600 mt-2">{errors.agree.message}</p>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
        <Input label="Date" value={new Date().toLocaleDateString("en-CA")} disabled />
        <Input label="Place *" {...register("place")} error={errors.place?.message} placeholder="e.g. Kathmandu" />
      </div>

      <div className="text-center">
        <button type="submit" className="bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-12 rounded-lg text-xl">
          Submit Application
        </button>
      </div>
    </form>
  );
}