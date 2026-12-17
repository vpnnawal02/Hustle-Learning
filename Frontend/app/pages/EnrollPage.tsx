"use client";

import EnrollFlow from "../components/enroll/EnrollFlow";

/**
 * Multi-step course enrolment, mirroring the subscription flow:
 * 01 Course → 02 Details → 03 Account (existing /login, external) →
 * 04 Review & confirm. Preselects via ?class=&course=&plan= links
 * from the course pages. See course-enrolment.md.
 */
export default function EnrollPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-text-primary">
      <main className="flex flex-1 flex-col">
        <EnrollFlow />
      </main>
    </div>
  );
}
