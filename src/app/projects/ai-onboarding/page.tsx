import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyPage from "@/components/CaseStudyPage";
import { getCaseStudy } from "@/lib/case-studies";

const study = getCaseStudy("ai-onboarding");

export const metadata: Metadata = {
  title: "AI-Powered Onboarding Flow | Vikas Shrivastav",
  description:
    "Case study: Personalized onboarding using recommendation models to accelerate time-to-value for new users.",
};

export default function AiOnboardingCaseStudy() {
  if (!study) notFound();
  return <CaseStudyPage study={study} />;
}
