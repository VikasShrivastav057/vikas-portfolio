"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { ArrowRight, BookOpen, Check, FileSearch, Mic, Search, ListChecks } from "lucide-react";
import { filters, projects, type Filter, type Project } from "@/lib/projects";
import { External } from "./Links";

function Preview({ theme }: Pick<Project, "theme">) {
  switch (theme) {
    case "urban":
      return (
        <div className="preview-window">
          <div className="window-title"><b>Help Me Choose</b><Search size={18} /></div>
          <Image src="/work/urban-company-search.jpg" alt="" width={848} height={391}
            sizes="(min-width: 1100px) 510px, (min-width: 761px) 40vw, 84vw" />
        </div>
      );
    case "facts":
      return (
        <div className="sample answer">
          <span>What’s the lock-in for HDFC ELSS?</span>
          <strong>A three-year lock-in</strong>
          <small><Check /> HDFC Mutual Fund · Sep 2026</small>
        </div>
      );
    case "voice":
      return (
        <div className="sample transcript">
          <div className="sound"><Mic />{[8,16,24,12,15,31,23,11,22,14,7,21,32,24,12,8,17,27,9].map((height, index) => <i key={index} style={{ height }} />)}</div>
          <strong>Write a <mark>brief</mark> for Monday.</strong>
          <small>Keep correction　 ·　 Undo</small>
        </div>
      );
    case "talent":
      return (
        <div className="sample review">
          <strong><FileSearch /> Review evidence</strong>
          <span>Required skill <b>SQL</b></span>
          <span>Project example <b>Verify in call</b></span>
        </div>
      );
    case "lab":
      return (
        <div className="sample lesson">
          <strong><BookOpen /> Product management</strong>
          <span><ListChecks /> Case practice</span>
          <span><ListChecks /> SQL exercises</span>
        </div>
      );
  }
}

function ProjectCard({ project }: { project: Project }) {
  const { category, href, title, summary, demo, demoLabel, theme } = project;
  return (
    <article className={"work-card " + theme} id={theme === "talent" ? "independent-projects-title" : undefined}>
      <div className="work-art" aria-hidden="true"><Preview theme={theme} /></div>
      <div className="work-copy">
        <p className="eyebrow">{category}</p>
        <h3><Link prefetch={false} className="card-link" href={href}>{title}</Link></h3>
        <p>{summary}</p>
        {theme === "urban" && (
          <div className="evidence"><span>1,500 reviews</span><span>12 interviews</span><span>7 MVP testers</span></div>
        )}
        <div className="actions">
          <Link prefetch={false} href={href} className="inline-link" aria-label={"Read case study for " + title}>Read case study <ArrowRight /></Link>
          {demo && <External href={demo}>{demoLabel ?? "Try demo"}</External>}
          {project.repo && theme !== "urban" && <External href={project.repo}>GitHub<span className="sr-only"> for {title}</span></External>}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [active, setActive] = useState<Filter>("All work");
  const visible = projects.filter(project => active === "All work" || project.tags.includes(active));
  return (
    <section className="wrap section work" id="projects" aria-labelledby="work-title">
      <div className="section-top">
        <h2 id="work-title">Selected work<span className="dot">.</span></h2>
        <div role="group" className="filters" aria-label="Filter projects">
          {filters.map(label => (
            <button type="button" key={label} aria-pressed={label === active} onClick={() => setActive(label)}>{label}</button>
          ))}
        </div>
      </div>
      <p className="sr-only" role="status">{visible.length} projects shown</p>
      <div className="work-grid">
        {visible.map(project => <ProjectCard key={project.href} project={project} />)}
      </div>
    </section>
  );
}
