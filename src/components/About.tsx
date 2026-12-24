import { Compass, Layers3, ChartNoAxesCombined } from "lucide-react";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="wrap section split about">
      <div>
        <p className="eyebrow">About me</p>
        <h2 id="about-title">From requirements to AI product decisions<span className="dot">.</span></h2>
      </div>
      <div className="prose">
        <p>I’m a Requirement Analyst with a background in US technical recruitment. Since 2019, my career has centered on understanding technical roles, evaluating skills and connecting business needs with the right capabilities. At Global Touchpoints, I work with clients and project stakeholders to clarify requirements and turn them into structured evaluation criteria.</p>
        <p>I apply that same problem-solving approach to AI product management and business analysis. I completed the NextLeap Product Manager Fellowship on 23 December 2026 and was recognized as a Top Fellow. Through the fellowship, I explored customer research, problem prioritisation, KPI trees, product metrics, prototyping and AI-assisted product discovery.</p>
        <p>My Urban Company graduation project investigated barriers to a second booking within 90 days. I combined customer research with analysis of 1,500 public reviews and built a service discovery prototype. MF Facts explored retrieval-augmented generation (RAG), source grounding, prompt engineering and response evaluation for a mutual fund assistant. My original ChatGPT voice coursework compared mobile voice experiences in India, mapped discovery, activation and retention KPIs, and proposed a transcript-correction wireframe and experiment.</p>
        <p>I’m also building knowledge of generative AI and LLM-based workflows. My focus is on defining clear requirements, validating AI outputs, designing human review where needed and connecting product decisions to measurable outcomes. My portfolio projects are independent or fellowship work, rather than claims of AI product delivery for my employer.</p>
      </div>
      <div className="approach-grid">
        <article><Compass aria-hidden="true" /><h3>Understand the need</h3><p>Clarify the problem through stakeholder conversations, customer research and evidence.</p></article>
        <article><Layers3 aria-hidden="true" /><h3>Prototype the solution</h3><p>Convert insights into requirements, user flows and testable AI-assisted experiences.</p></article>
        <article><ChartNoAxesCombined aria-hidden="true" /><h3>Measure and refine</h3><p>Evaluate responses, define success metrics and use guardrails to inform the next iteration.</p></article>
      </div>
    </section>
  );
}


