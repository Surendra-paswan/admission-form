"use client";

import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { academicSchema } from "@/schema/academicSchema";
import { type AcademicData } from "@/schema/types";
import { useFormStore } from "@/store/useFormStore";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";
import { FileUpload } from "../ui/FileUpload";
import { Button } from "../ui/Button";
import { faculties, programs } from "@/schema/data";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Console } from "console";

export default function Step4_AcademicForm() {
  const { data, updateData, nextStep } = useFormStore();

  const [qualifications, setQualifications] = useState<any[]>([]);

  // Load previous qualifications safely
  useEffect(() => {
    const prev = (data as any)?.previousQualifications;
    if (Array.isArray(prev) && prev.length > 0) {
      setQualifications(prev);
    } else {
      setQualifications([
        { level: "", board: "", institution: "", passedYear: "", division: "", marksheet: null }
      ]);
    }
  }, [data]);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    getValues,
    trigger,
    formState: { errors, isValid },
  } = useForm<AcademicData>({
    resolver: zodResolver(academicSchema),
    mode: "onChange", // Real-time validation
    defaultValues: (data as AcademicData) || {},
  });

  const faculty = watch("current.faculty") || "";

const onSubmitError = async() =>
{

}

  const onSubmit = async () => {
    // const valid = await trigger(); // Manually trigger validation

    // if (!valid) {
    //   toast.error("कृपया सभी जरूरी (*) फील्ड्स सही से भरें");
    //   return;
    // }

    console.log("heeoo")

    const currentValues = getValues();

    const finalData = {
      ...currentValues,
      previousQualifications: qualifications, // includes marksheet files
    };

    updateData(finalData);
    toast.success("Step 4 saved successfully!");
    nextStep();
  };

  const addQualification = () => {
    setQualifications([
      ...qualifications,
      { level: "", board: "", institution: "", passedYear: "", division: "", marksheet: null }
    ]);
  };

  const removeQualification = (index: number) => {
    setQualifications(qualifications.filter((_, i) => i !== index));
  };

  const handleMarksheetUpload = (index: number, file: File | null) => {
    setValue(`previousQualifications.${index}.marksheet` as any, file);
    const updated = [...qualifications];
    updated[index].marksheet = file;
    setQualifications(updated);
  };

  return (
    <form id="step-4-form" onSubmit={handleSubmit(onSubmit, onSubmitError)} className="space-y-8">
      <h2 className="text-2xl font-semibold mb-6">4. Academic Details</h2>

      {/* Current Program */}
      <div className="bg-indigo-50 p-6 rounded-lg">
        <h3 className="font-bold text-lg mb-4">Current Program Enrollment</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label="Faculty *"
            options={faculties}
            {...register("current.faculty")}
            error={errors.current?.faculty?.message}
          />
          <Select
            label="Program *"
            options={programs[faculty] || []}
            {...register("current.program")}
            error={errors.current?.program?.message}
          />
          <Select label="Level *" options={["+2", "Bachelor", "Master"]} {...register("current.level")} />
          <Input
            label="Roll Number *"
            {...register("current.rollNo")}
            error={errors.current?.rollNo?.message}
          />
          <Input
            label="Registration No *"
            {...register("current.regNo")}
            error={errors.current?.regNo?.message}
          />
          <Input label="Enroll Date *" type="date" {...register("current.enrollDate")} />
        </div>
      </div>

      {/* Previous Qualifications */}
      <div className="space-y-4">
        <h3 className="font-bold text-lg">Previous Academic History</h3>
        {qualifications.map((_, index) => (
          <div key={index} className="border border-gray-300 p-6 rounded-lg relative">
            {qualifications.length > 1 && (
              <button
                type="button"
                onClick={() => removeQualification(index)}
                className="absolute top-2 right-2 text-red-600 font-bold text-xl hover:bg-red-50 w-8 h-8 rounded-full flex items-center justify-center"
              >
                ×
              </button>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Qualification (e.g. SEE, +2) *"
                {...register(`previousQualifications.${index}.level` as any)}
                error={errors.previousQualifications?.[index]?.level?.message}
              />
              <Input
                label="Board/University *"
                {...register(`previousQualifications.${index}.board` as any)}
                error={errors.previousQualifications?.[index]?.board?.message}
              />
              <Input
                label="Institution Name *"
                {...register(`previousQualifications.${index}.institution` as any)}
                error={errors.previousQualifications?.[index]?.institution?.message}
              />
              <Input
                label="Passed Year *"
                {...register(`previousQualifications.${index}.passedYear` as any)}
                error={errors.previousQualifications?.[index]?.passedYear?.message}
              />
              <Input
                label="Division/GPA *"
                {...register(`previousQualifications.${index}.division` as any)}
                error={errors.previousQualifications?.[index]?.division?.message}
              />
              <FileUpload
                label="Marksheet Upload"
                accept=".pdf,image/*"
                onChange={(file) => handleMarksheetUpload(index, file)}
              />
            </div>
          </div>
        ))}
        <Button type="button" onClick={addQualification} variant="outline">
          + Add Another Qualification
        </Button>
      </div>

      {/* Documents */}
      <div className="bg-gray-50 p-6 rounded-lg">
        <h3 className="font-bold text-lg mb-4">Required Documents</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FileUpload
            label="Passport Size Photo *"
            maxSize={2}
            onChange={(f) => setValue("documents.photo", f)}
          />
          <FileUpload
            label="Signature *"
            maxSize={1}
            onChange={(f) => setValue("documents.signature", f)}
          />
          <FileUpload
            label="Citizenship Copy *"
            maxSize={5}
            onChange={(f) => setValue("documents.citizenship", f)}
          />
        </div>
      </div>
    </form>
  );
}