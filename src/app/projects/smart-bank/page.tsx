import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyPage from "@/components/CaseStudyPage";
import { getCaseStudy } from "@/lib/case-studies";

const study = getCaseStudy("smart-bank");

export const metadata: Metadata = {
  title: "Smart Bank Software | Vikas Shrivastav",
  description:
    "Case study: AI chatbot to resolve customer queries instantly, reducing call center volume and wait times.",
};

export default function SmartBankCaseStudy() {
  if (!study) notFound();
  return <CaseStudyPage study={study} />;
}
