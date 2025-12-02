"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { personalSchema } from "@/schema/personalSchema";
import { type PersonalData } from "@/schema/types";
import { useFormStore } from "@/store/useFormStore";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";
import { FileUpload } from "../ui/FileUpload";
import { bloodGroups, maritalStatus, religions, ethnicities, disabilities } from "@/schema/data";

export default function Step1_PersonalForm() {
  const { data, updateData, nextStep } = useFormStore();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<PersonalData>({
    resolver: zodResolver(personalSchema),
    defaultValues: data,
  });

  const onSubmit = (formData: PersonalData) => {
    updateData(formData);
    nextStep();
  };

  const disability = watch("disability");

  return (
    <form id="step-1-form" onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <h2 className="text-2xl font-semibold mb-6">1. Personal & Biometric Details</h2>

      <FileUpload
        label="Photo (Max 1MB, PNG/JPG)"
        accept="image/png,image/jpeg"
        maxSize={1}
        onChange={(file) => setValue("photo", file || undefined)}
        error={errors.photo?.message?.toString()}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Input label="First Name *" {...register("firstName")} error={errors.firstName?.message} />
        <Input label="Middle Name" {...register("middleName")} error={errors.middleName?.message} />
        <Input label="Last Name *" {...register("lastName")} error={errors.lastName?.message} />
      </div>

      <Input label="Date of Birth *" type="date" {...register("dob")} error={errors.dob?.message} />
      <Input label="Place of Birth" {...register("placeOfBirth")} />

      <Select label="Nationality *" options={["Nepali", "Indian", "Other"]} {...register("nationality")} error={errors.nationality?.message} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Input label="Citizenship Number *" {...register("citizenshipNumber")} error={errors.citizenshipNumber?.message} />
        <Input label="Issue Date *" type="date" {...register("citizenshipIssueDate")} error={errors.citizenshipIssueDate?.message} />
        <Input label="Issue District *" {...register("citizenshipIssueDistrict")} error={errors.citizenshipIssueDistrict?.message} />
      </div>

      <Input label="Email *" type="email" {...register("email")} error={errors.email?.message} />
      <Input label="Alternate Email" type="email" {...register("alternateEmail")} error={errors.alternateEmail?.message} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input label="Primary Mobile *" {...register("primaryMobile")} error={errors.primaryMobile?.message} />
        <Input label="Secondary Mobile" {...register("secondaryMobile")} error={errors.secondaryMobile?.message} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Input label="Emergency Name *" {...register("emergencyName")} error={errors.emergencyName?.message} />
        <Input label="Relation *" {...register("emergencyRelation")} error={errors.emergencyRelation?.message} />
        <Input label="Emergency Number *" {...register("emergencyNumber")} error={errors.emergencyNumber?.message} />
      </div>

      <Select label="Gender *" options={["Male", "Female", "Other"]} {...register("gender")} error={errors.gender?.message} />
      <Select label="Blood Group" options={bloodGroups} {...register("bloodGroup")} />
      <Select label="Marital Status" options={maritalStatus} {...register("maritalStatus")} />
      <Select label="Religion" options={religions} {...register("religion")} />
      <Select label="Ethnicity *" options={ethnicities} {...register("ethnicity")} error={errors.ethnicity?.message} />

      <Select label="Disability Status" options={disabilities} {...register("disability")} />
      {disability && disability !== "None" && (
        <>
          <Input label="Disability Type" {...register("disabilityType")} />
          <Input label="Percentage" type="number" {...register("disabilityPercentage")} />
        </>
      )}
    </form>
  );
}