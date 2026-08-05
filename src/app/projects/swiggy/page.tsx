import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyPage from "@/components/CaseStudyPage";
import { getCaseStudy } from "@/lib/case-studies";

const study = getCaseStudy("swiggy");

export const metadata: Metadata = {
  title: "Swiggy Product Improvement | Vikas Shrivastav",
  description:
    "Case study: AI-powered food recommendation engine for Swiggy to reduce decision fatigue and increase order conversion.",
};

export default function SwiggyCaseStudy() {
  if (!study) notFound();
  return <CaseStudyPage study={study} />;
}
