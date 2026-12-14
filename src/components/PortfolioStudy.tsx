import type { ReactNode } from "react";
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
    </article>
  );
}
