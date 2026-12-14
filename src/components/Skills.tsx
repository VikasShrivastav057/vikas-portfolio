import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { mutualFunds, urban } from "@/lib/nextleap";
import { talent } from "@/lib/projects";

const examples = [
  { title: "AI product management", detail: "Define how to measure repeat bookings and catch poor service recommendations.", href: urban.href + "#measurement" },
  { title: "Prompt engineering", detail: "Tell an assistant how to choose a source and when to say the evidence is insufficient.", href: mutualFunds.href + "#prompt-engineering" },
  { title: "Salesforce CRM fundamentals", detail: "Clarify how accounts and opportunities should appear in a sales pipeline report.", href: talent.href + "#salesforce" },
  { title: "Discovery & prioritization", detail: "Compare customer interviews with patterns in public reviews.", href: urban.href + "#priorities" },
  { title: "AI evaluation", detail: "Test when an assistant should answer, clarify or decline.", href: mutualFunds.href + "#validation" },
  { title: "Requirements analysis", detail: "Turn a job description into evidence a recruiter can check.", href: talent.href + "#requirements" },
];

export default function Skills() {
  return (
    <section id="skills" className="wrap skills" aria-labelledby="skills-title">
      <h2 id="skills-title">Skills in practice<span className="dot">.</span></h2>
      {examples.map(({ title, detail, href }) => (
        <Link prefetch={false} key={title} href={href}>
          <h3>{title} <ArrowUpRight /></h3><p>{detail}</p>
        </Link>
      ))}
    </section>
  );
}
