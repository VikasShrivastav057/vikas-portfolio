import Link from "next/link";
import type { CaseStudy } from "@/lib/case-studies";

interface CaseStudyPageProps {
  study: CaseStudy;
}

function SectionHeading({
  label,
  title,
}: {
  label: string;
  title: string;
}) {
  return (
    <div>
      <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">
        {label}
      </p>
      <h2 className="section-title mt-2">{title}</h2>
    </div>
  );
}

export default function CaseStudyPage({ study }: CaseStudyPageProps) {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden section-padding pt-32">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-100/60 blur-3xl" />
          <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-brand-50 blur-3xl" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
        </div>

        <div className="section-container">
          <Link
            href="/#projects"
            className="inline-flex items-center text-sm font-medium text-slate-500 transition-colors hover:text-brand-600"
          >
            <svg
              className="mr-1.5 h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M7 16l-4-4m0 0l4-4m-4 4h18"
              />
            </svg>
            Back to Portfolio
          </Link>

          <div className="mt-8 max-w-3xl">
            <div className="flex flex-wrap gap-2">
              {study.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl">
              {study.title}
            </h1>
            <p className="mt-4 text-xl leading-relaxed text-slate-600">
              {study.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap gap-6 text-sm text-slate-500">
              <div>
                <span className="font-semibold text-slate-700">Role</span>
                <p className="mt-0.5">{study.hero.role}</p>
              </div>
              <div>
                <span className="font-semibold text-slate-700">Timeline</span>
                <p className="mt-0.5">{study.hero.timeline}</p>
              </div>
              <div>
                <span className="font-semibold text-slate-700">Team</span>
                <p className="mt-0.5">{study.hero.team}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Overview */}
      <section className="section-padding bg-slate-50">
        <div className="section-container max-w-3xl">
          <SectionHeading label="Overview" title="Project Overview" />
          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            {study.overview}
          </p>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="section-padding">
        <div className="section-container max-w-3xl">
          <SectionHeading label="Challenge" title="Problem Statement" />
          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            {study.problemStatement}
          </p>
        </div>
      </section>

      {/* User Research */}
      <section className="section-padding bg-slate-50">
        <div className="section-container max-w-3xl">
          <SectionHeading label="Discovery" title="User Research" />
          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            {study.userResearch.summary}
          </p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="font-semibold text-slate-900">Methods</h3>
              <ul className="mt-4 space-y-2">
                {study.userResearch.methods.map((method) => (
                  <li
                    key={method}
                    className="flex items-start gap-2 text-sm text-slate-600"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                    {method}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="font-semibold text-slate-900">Key Findings</h3>
              <ul className="mt-4 space-y-2">
                {study.userResearch.findings.map((finding) => (
                  <li
                    key={finding}
                    className="flex items-start gap-2 text-sm text-slate-600"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                    {finding}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* User Persona */}
      <section className="section-padding">
        <div className="section-container max-w-3xl">
          <SectionHeading label="Empathy" title="User Persona" />
          <div className="mt-8 rounded-2xl border border-brand-100 bg-brand-50 p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-brand-600 text-2xl font-bold text-white">
                {study.persona.name.charAt(0)}
              </div>
              <div>
                <h3 className="text-xl font-semibold text-slate-900">
                  {study.persona.name}
                </h3>
                <p className="text-sm text-slate-500">
                  {study.persona.age} · {study.persona.occupation}
                </p>
              </div>
            </div>

            <blockquote className="mt-6 border-l-4 border-brand-400 pl-4 italic text-brand-800">
              &ldquo;{study.persona.quote}&rdquo;
            </blockquote>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <h4 className="font-semibold text-slate-900">Goals</h4>
                <ul className="mt-3 space-y-2">
                  {study.persona.goals.map((goal) => (
                    <li
                      key={goal}
                      className="flex items-start gap-2 text-sm text-slate-600"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                      {goal}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900">Frustrations</h4>
                <ul className="mt-3 space-y-2">
                  {study.persona.frustrations.map((frustration) => (
                    <li
                      key={frustration}
                      className="flex items-start gap-2 text-sm text-slate-600"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-400" />
                      {frustration}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pain Points */}
      <section className="section-padding bg-slate-50">
        <div className="section-container max-w-3xl">
          <SectionHeading label="Analysis" title="Pain Points" />
          <ul className="mt-8 space-y-3">
            {study.painPoints.map((point, index) => (
              <li
                key={point}
                className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-100 text-sm font-bold text-brand-600">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="pt-1 text-slate-600">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* KPI Tree */}
      <section className="section-padding">
        <div className="section-container max-w-3xl">
          <SectionHeading label="Metrics" title="KPI Tree" />
          <div className="mt-8 flex flex-col items-center">
            <div className="rounded-2xl border-2 border-brand-600 bg-brand-600 px-8 py-4 text-center shadow-lg shadow-brand-600/20">
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-200">
                North Star Metric
              </p>
              <p className="mt-1 text-lg font-bold text-white">
                {study.kpiTree.northStar}
              </p>
            </div>

            <div className="mt-2 h-8 w-0.5 bg-brand-300" />

            <div className="grid w-full gap-4 sm:grid-cols-3">
              {study.kpiTree.metrics.map((metric) => (
                <div key={metric.label} className="flex flex-col items-center">
                  <div className="hidden h-8 w-0.5 bg-brand-300 sm:block" />
                  <div className="w-full rounded-xl border border-brand-200 bg-brand-50 px-4 py-3 text-center">
                    <p className="font-semibold text-brand-800">
                      {metric.label}
                    </p>
                  </div>
                  <div className="mt-2 h-4 w-0.5 bg-brand-200" />
                  <ul className="w-full space-y-2">
                    {metric.children.map((child) => (
                      <li
                        key={child}
                        className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-center text-sm text-slate-600"
                      >
                        {child}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Proposed Solution */}
      <section className="section-padding bg-slate-50">
        <div className="section-container max-w-3xl">
          <SectionHeading label="Strategy" title="Proposed Solution" />
          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            {study.proposedSolution}
          </p>
        </div>
      </section>

      {/* MVP */}
      <section className="section-padding">
        <div className="section-container max-w-3xl">
          <SectionHeading label="Build" title="MVP" />
          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            {study.mvp.description}
          </p>
          <ul className="mt-6 space-y-3">
            {study.mvp.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-3 rounded-xl border border-brand-100 bg-brand-50 p-4"
              >
                <svg
                  className="mt-0.5 h-5 w-5 shrink-0 text-brand-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span className="text-slate-700">{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Product Roadmap */}
      <section className="section-padding bg-slate-50">
        <div className="section-container max-w-3xl">
          <SectionHeading label="Execution" title="Product Roadmap" />
          <div className="mt-8 space-y-6">
            {study.roadmap.map((phase, index) => (
              <div
                key={phase.phase}
                className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-sm font-bold text-white">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold text-slate-900">
                      {phase.phase}
                    </h3>
                    <p className="text-sm text-brand-600">{phase.timeline}</p>
                  </div>
                </div>
                <ul className="mt-4 space-y-2 pl-14">
                  {phase.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-slate-600"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="section-padding">
        <div className="section-container max-w-3xl">
          <SectionHeading label="Metrics" title="Illustrative impact" />
          <p className="mt-4 text-sm leading-relaxed text-slate-600">Figures are included as concept assumptions and projected outcomes.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {study.impact.map((item) => (
              <div
                key={item.value}
                className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm transition-shadow hover:shadow-md"
              >
                <p className="text-3xl font-bold text-brand-600">
                  {item.metric}
                </p>
                <p className="mt-1 font-semibold text-slate-900">
                  {item.value}
                </p>
                <p className="mt-2 text-sm text-slate-500">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Learnings */}
      <section className="section-padding bg-slate-50">
        <div className="section-container max-w-3xl">
          <SectionHeading label="Reflection" title="Key Learnings" />
          <ul className="mt-8 space-y-4">
            {study.keyLearnings.map((learning) => (
              <li
                key={learning}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <svg
                  className="mt-0.5 h-5 w-5 shrink-0 text-brand-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18"
                  />
                </svg>
                <span className="text-slate-600 leading-relaxed">{learning}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Back to Portfolio */}
      <section className="section-padding">
        <div className="section-container text-center">
          <Link
            href="/#projects"
            className="inline-flex items-center justify-center rounded-full bg-brand-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-600/25 transition-all hover:bg-brand-700 hover:shadow-xl"
          >
            <svg
              className="mr-2 h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M7 16l-4-4m0 0l4-4m-4 4h18"
              />
            </svg>
            Back to Portfolio
          </Link>
        </div>
      </section>
    </>
  );
}
