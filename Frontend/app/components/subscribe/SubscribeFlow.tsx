"use client";

import { SubscriptionProvider, useSubscription } from "./SubscriptionContext";
import SubscriptionLayout from "./SubscriptionLayout";
import PlanSelection from "./PlanSelection";
import StudentDetailsForm from "./StudentDetailsForm";
import CheckoutReview from "./CheckoutReview";

function FlowInner() {
  const { step, setStep, goNext, goBack } = useSubscription();

  return (
    <SubscriptionLayout
      step={step}
      onStepClick={(s) => {
        // Allow backward navigation only. Index 2 (Account) has no
        // in-flow page — it happens externally on /login.
        if (s < step && s !== 2) setStep(s);
      }}
      form={
        <>
          {step === 0 && <PlanSelection onValidNext={goNext} />}
          {step === 1 && <StudentDetailsForm onBack={goBack} />}
          {step === 3 && <CheckoutReview onBack={goBack} />}
        </>
      }
    />
  );
}

export default function SubscribeFlow() {
  return (
    <SubscriptionProvider>
      <FlowInner />
    </SubscriptionProvider>
  );
}
