import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/projects";
import { External } from "./Links";

type Resource = [label: string, href: string];
export type Chapter = { id: string; title: string; label: string; body: ReactNode };

export function Resources({ links }: { links: Resource[] }) {
  return (
    <div className="actions resources">
      {links.map(([label, href]) => <External href={href} key={href}>{label}</External>)}
    </div>
  );
}

export function Flow({ steps }: { steps: string[] }) {
  return <ol className="flow">{steps.map(step => <li key={step}>{step}</li>)}</ol>;
}

export function Reading({ title, children }: { title: string; children: ReactNode }) {
  return <div className="insight"><h3>{title}</h3>{children}</div>;
}

export default function PortfolioStudy({ category, title, introduction, role, evidence, links, chapters }: {
  category: string;
  title: string;
  introduction: string;
  role: string;
  evidence: string;
  links: Resource[];
  chapters: Chapter[];
}) {
  const currentTitle = title === "Help Me Choose" ? "Urban Company" : title;
  const currentIndex = projects.findIndex(project => project.title === currentTitle);
  const next = projects[(currentIndex + 1) % projects.length];
  const previous = projects[(currentIndex + projects.length - 1) % projects.length];
  return (
    <article>
      <header className="study-hero">
        <p className="eyebrow">{category}</p>
        <h1>{title}<span className="dot">.</span></h1>
        <p className="lead">{introduction}</p>
        <div className="actions">
          {links.map(([label, href], index) => (
            <External key={href} href={href} className={index === 0 ? "button solid" : "inline-link"}>{label}</External>
          ))}
        </div>
        <dl className="brief">
          <div><dt>My contribution</dt><dd>{role}</dd></div>
          <div><dt>Evidence so far</dt><dd>{evidence}</dd></div>
        </dl>
      </header>
      <div className="reading">
        <nav aria-label="On this page" className="chapters">
          <p className="eyebrow">On this page</p>
          <ul>{chapters.map(({ id, label }) => <li key={id}><a href={"#" + id}>{label}</a></li>)}</ul>
        </nav>
        <div className="chapters-body">
          {chapters.map(({ id, title, body }) => (
            <section id={id} key={id} aria-labelledby={id + "-heading"}>
              <h2 id={id + "-heading"}>{title}</h2>
              <div className="prose">{body}</div>
            </section>
          ))}
        </div>
      </div>
      <section className="related-studies" aria-labelledby="related-title">
        <h2 id="related-title">Explore more work<span className="dot">.</span></h2>
        <div className="related-grid">
          {[previous, next].map(project => (
            <Link prefetch={false} className="related-card" href={project.href} key={project.href}>
              <span className="eyebrow">{project.category}</span>
              <h3>{project.title}<ArrowUpRight aria-hidden="true" /></h3>
              <p>{project.summary}</p>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}

