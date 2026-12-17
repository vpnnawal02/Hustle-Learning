"use client";

import { EnrollProvider, useEnroll } from "./EnrollContext";
import EnrollLayout from "./EnrollLayout";
import CourseSelection from "./CourseSelection";
import EnrollStudentDetailsForm from "./EnrollStudentDetailsForm";
import EnrollReview from "./EnrollReview";

function FlowInner() {
  const { step, setStep, goNext, goBack } = useEnroll();

  return (
    <EnrollLayout
      step={step}
      onStepClick={(s) => {
        // Backward only; index 2 (Account) is external on /login.
        if (s < step && s !== 2) setStep(s);
      }}
      form={
        <>
          {step === 0 && <CourseSelection onValidNext={goNext} />}
          {step === 1 && <EnrollStudentDetailsForm onBack={goBack} />}
          {step === 3 && <EnrollReview onBack={goBack} />}
        </>
      }
    />
  );
}

export default function EnrollFlow() {
  return (
    <EnrollProvider>
      <FlowInner />
    </EnrollProvider>
  );
}
