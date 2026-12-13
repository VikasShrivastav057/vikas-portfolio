import Link from "next/link";
import type { ReactNode } from "react";

type StudyLink = { label: string; href: string };

export function StudyLinks({ links }: { links: StudyLink[] }) {
  return (
    <div className="portfolio-actions">
      {links.map(({ label, href }, index) => (
        <a key={href} className={index === 0 ? "portfolio-button button-dark" : "portfolio-text-link"} href={href}>
          {label} <span aria-hidden="true">↗</span>
        </a>
      ))}
    </div>
  );
}

export function StudyIntro({
  label, title, description, links, facts,
}: {
  label: string;
  title: string;
  description: string;
  links?: StudyLink[];
  facts?: { label: string; value: string }[];
}) {
  return (
    <header className="study-intro">
      <div className="section-container">
        <Link className="portfolio-text-link study-back" href="/#projects"><span aria-hidden="true">←</span> All projects</Link>
        <p className="portfolio-kicker">{label}</p>
        <h1>{title}</h1>
        <p className="study-lede">{description}</p>
        {links && <StudyLinks links={links} />}
        {facts && (
          <dl className="study-facts">
            {facts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}
          </dl>
        )}
      </div>
    </header>
  );
}

export function StudySection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className="study-section" id={id} aria-labelledby={id + "-heading"}>
      <h2 id={id + "-heading"}>{title}</h2>
      <div className="study-copy">{children}</div>
    </section>
  );
}
