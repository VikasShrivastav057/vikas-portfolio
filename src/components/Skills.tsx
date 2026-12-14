import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { mutualFunds, urban } from "@/lib/nextleap";
import { talent } from "@/lib/projects";

const examples = [
  { title: "Requirements analysis", detail: "Turn a job description into evidence a recruiter can check.", href: talent.href + "#requirements" },
  { title: "Discovery & prioritization", detail: "Compare customer interviews with patterns in public reviews.", href: urban.href + "#priorities" },
  { title: "AI evaluation", detail: "Test when an assistant should answer, clarify or decline.", href: mutualFunds.href + "#validation" },
];

export default function Skills() {
  return (
    <section id="skills" className="wrap skills" aria-label="Skills in practice">
      {examples.map(({ title, detail, href }) => (
        <Link prefetch={false} key={title} href={href}>
          <h3>{title} <ArrowUpRight /></h3><p>{detail}</p>
        </Link>
      ))}
    </section>
  );
}
