"use client";

import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight, AudioLines, BookOpen, Check, Database, FileSearch,
  ListChecks, MessageSquareText, Mic, Search, Sparkles, Tags,
} from "lucide-react";
import { aiSkills, views, type Project } from "@/lib/projects";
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
          <strong><BookOpen /> AI course tutor</strong>
          <span><ListChecks /> Case practice</span>
          <span><ListChecks /> SQL exercises</span>
        </div>
      );
  }
}

const projectProof = {
  urban: { status: "Tested prototype", tags: ["Discovery", "Retention", "KPI design"], evidence: "1,500 public reviews · 7 reported prototype tests" },
  facts: { status: "Evaluated demo", tags: ["RAG", "Prompt design", "AI evaluation"], evidence: "41 reviewed facts · 66/66 browser tests" },
  voice: { status: "UX concept", tags: ["User research", "Interaction design", "Experiment plan"], evidence: "3 coursework milestones · adoption unmeasured" },
  talent: { status: "Independent prototype", tags: ["Requirements", "Human review", "AI matching"], evidence: "Source code and sign-in workspace · quality unmeasured" },
  lab: { status: "Published learning app", tags: ["AI tutor", "Learning design", "Guardrails"], evidence: "52 lessons · 7 cases · learning gains unmeasured" },
};

function ProjectCard({ project, featured }: { project: Project; featured: boolean }) {
  const { category, href, title, summary, demo, demoLabel, theme } = project;
  const proof = projectProof[theme];
  return (
    <article className={"work-card " + theme + (featured ? " featured" : "")} id={theme === "talent" ? "independent-projects-title" : undefined}>
      <div className="work-art" aria-hidden="true"><Preview theme={theme} /></div>
      <div className="work-copy">
        <div className="card-meta"><p className="eyebrow">{category}</p><span className="project-stage">{proof.status}</span></div>
        <h3><Link prefetch={false} className="card-link" href={href}>{title}</Link></h3>
        <p>{summary}</p>
        <ul className="project-tags" aria-label="Methods">{proof.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
        {!featured && <p className="project-proof">{proof.evidence}</p>}
        {featured && (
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

const skillIcons = {
  workflow: MessageSquareText, discovery: Tags, architecture: Database,
  design: FileSearch, solution: AudioLines, validation: ListChecks,
};

function SkillExamples() {
  return (
    <div className="skill-examples">
      {aiSkills.map(({ title, detail, project, anchor }) => {
        const Icon = skillIcons[anchor];
        return (
          <Link prefetch={false} className={"skill-example " + project.theme}
            key={title} href={project.href + "#" + anchor}>
            <span className="skill-icon"><Icon aria-hidden="true" /></span>
            <h3>{title}</h3>
            <p>{detail}</p>
            <span className="skill-source">{project.title} <ArrowRight size={17} aria-hidden="true" /></span>
          </Link>
        );
      })}
    </div>
  );
}

const filters = [
  ...views.map(({ id, label, projects }) => ({ id, label, count: projects.length })),
  { id: "ai-skills", label: "AI Skills", count: aiSkills.length },
];

function selectView(id: string) {
  const url = new URL(window.location.href);
  if (id === "all") url.searchParams.delete("work");
  else url.searchParams.set("work", id);
  url.hash = "projects";
  window.history.replaceState(null, "", url.href);
}

function Gallery({ selection }: { selection: string | null }) {
  const view = views.find(item => item.id === selection) ?? views[0];
  const skills = selection === "ai-skills";
  const active = skills ? "ai-skills" : view.id;
  return (
    <section className="wrap section work" id="projects" aria-labelledby="work-title">
      <div className="section-top">
        <div className="work-heading"><h2 id="work-title">Selected work<span className="dot">.</span></h2><p>Explore the decision, prototype and evidence behind each project.</p></div>
        <div role="group" className="filters" aria-label="Filter projects">
          {filters.map(({ id, label, count }) => (
            <button type="button" key={id} aria-pressed={id === active}
              aria-controls="work-results" onClick={() => selectView(id)}>
              {id === "ai-skills" && <Sparkles size={16} aria-hidden="true" />}
              {label}<span className="filter-count" aria-hidden="true">{count}</span>
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" role="status" aria-atomic="true">
        {skills ? aiSkills.length + " AI skills with project examples" : view.label + ", " + view.projects.length + " projects shown"}
      </p>
      <div id="work-results">
        {skills ? <SkillExamples /> : (
          <div className={active === "all" ? "work-grid" : "work-grid by-role"}>
            {view.projects.map(project => (
              <ProjectCard key={project.href} project={project} featured={active === "all" && project.theme === "urban"} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function SelectedView() {
  const params = useSearchParams();
  return <Gallery selection={params.get("work")} />;
}

export default function Projects() {
  return (
    <Suspense fallback={<Gallery selection={null} />}>
      <SelectedView />
    </Suspense>
  );
}

