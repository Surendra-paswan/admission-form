"use client";

import { useFormStore } from "@/store/useFormStore";
import Step1_PersonalForm from "@/components/Forms/Step1_PersonalForm";
import Step2_AddressForm from "@/components/Forms/Step2_AddressForm";
import Step3_ParentForm from "@/components/Forms/Step3_ParentForm";
import Step4_AcademicForm from "@/components/Forms/Step4_AcademicForm";
import Step5_FinancialExtraForm from "@/components/Forms/Step5_FinancialExtraForm";
import Step6_DeclarationForm from "@/components/Forms/Step6_DeclarationForm";
import { Button } from "@/components/ui/Button";

export default function Home() {
  const { step, nextStep, prevStep } = useFormStore();

  const renderStep = () => {
    switch (step) {
      case 1:
        return <Step1_PersonalForm />;
      case 2:
        return <Step2_AddressForm />;
      case 3:
        return <Step3_ParentForm />;
      case 4:
        return <Step4_AcademicForm />;
      case 5:
        return <Step5_FinancialExtraForm />;
      case 6:
        return <Step6_DeclarationForm />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg p-8">
        <h1 className="text-3xl font-bold text-center mb-8">
          Student Admission Form
        </h1>

        {/* Progress Bar */}
        <div className="flex justify-between mb-10">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className={`w-12 h-12 rounded-full flex items-center justify-center font-semibold ${
                step >= i ? "bg-blue-600 text-white" : "bg-gray-300 text-gray-600"
              }`}
            >
              {i}
            </div>
          ))}
        </div>

        <div className="mb-8">{renderStep()}</div>

        <div className="flex justify-between">
          {step > 1 && (
            <Button type="button" onClick={prevStep} variant="outline">
              Previous
            </Button>
          )}
          {step < 6 && (
            <Button type="submit" form={`step-${step}-form`} className="ml-auto">
              Next
            </Button>
          )}
          {step === 6 && (
            <Button type="submit" form="step-6-form" className="ml-auto">
              Submit Application
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}