import Link from "next/link";
import { certifications } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";

const facts = [
  { number: "5", label: "AI & product case studies", href: "/#projects", detail: "Independent and fellowship work" },
  { number: "1,500", label: "Public reviews analysed", href: "/projects/urban-company#discovery", detail: "Urban Company discovery study" },
  { number: "66/66", label: "Browser evaluation cases passed", href: "/projects/mf-facts#validation", detail: "MF Facts · published test suite" },
  { number: String(certifications.length), label: "Certifications and course records", href: "/#certifications", detail: "Product, AI and business analysis" },
];

export default function Proof() {
  return (
    <section className="proof-band" aria-label="Portfolio evidence at a glance">
      <div className="wrap proof-grid">
        {facts.map(({ number, label, detail, href }) => (
          <Link prefetch={false} className="proof-item" key={href} href={href}>
            <span className="proof-number">{number}<ArrowUpRight aria-hidden="true" /></span>
            <strong>{label}</strong>
            <small>{detail}</small>
          </Link>
        ))}
      </div>
    </section>
  );
}
