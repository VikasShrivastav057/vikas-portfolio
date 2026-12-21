import Link from "next/link";
import { ArrowUpRight, Compass, ChartNoAxesCombined, LayoutTemplate, BrainCircuit, ListChecks, Wrench, MonitorSmartphone, Map, Target, FileText } from "lucide-react";
import { mutualFunds, urban } from "@/lib/nextleap";
import { talent } from "@/lib/projects";

const toolkit = [
  { title: "Product management & strategy", Icon: Map, items: ["Product vision", "Product strategy", "Product lifecycle", "MVP definition", "Product roadmaps", "Feature prioritisation", "RICE framework", "Impact vs effort", "Product requirements", "Go-to-market fundamentals"] },
  { title: "Product discovery", Icon: Compass, items: ["User research", "Customer interviews", "Surveys", "Competitive analysis", "Market research", "Personas", "Journey mapping", "Pain point analysis", "Problem framing", "Opportunity sizing", "Hypothesis validation", "Jobs to be Done"] },
  { title: "Business objectives & outcomes", Icon: Target, items: ["Business goal definition", "Customer value", "OKRs", "North Star metrics", "KPI trees", "Success criteria", "Business impact", "Outcome-based prioritisation", "ROI fundamentals", "Risk & trade-offs", "Stakeholder alignment"] },
  { title: "Product & business documentation", Icon: FileText, items: ["PRDs", "BRDs", "FRDs", "User stories", "Acceptance criteria", "Process flows", "Scope & constraints", "Requirements traceability", "Meeting notes", "Decision logs", "Research summaries", "Evidence logs"] },
  { title: "Business analysis & delivery", Icon: ListChecks, items: ["Requirements gathering", "Stakeholder alignment", "Agile / Scrum", "Requirement clarification", "Process analysis", "Backlog fundamentals", "Sprint planning", "Dependency tracking", "Release readiness"] },
  { title: "Growth & analytics", Icon: ChartNoAxesCombined, items: ["Dashboards", "Product metrics", "User segmentation", "Funnel analysis", "Cohort retention", "Activation metrics", "In-app nudges", "Success metrics", "Analytical problem solving"] },
  { title: "Design & validation", Icon: LayoutTemplate, items: ["Figma", "Wireframing", "User flows", "AI-assisted prototyping", "Hypothesis formulation", "A/B testing", "Guardrails", "User acceptance testing"] },
  { title: "AI & automation", Icon: BrainCircuit, items: ["Prompt engineering", "Context engineering", "Generative AI", "LLM evaluation", "RAG", "Embeddings", "Source grounding", "Workflow automation", "Human-in-the-loop review"] },
  { title: "Tools used in projects", Icon: MonitorSmartphone, items: ["ChatGPT", "Figma", "Canva", "Google Colab", "GitHub", "Streamlit", "Vercel", "Ollama", "ChromaDB", "Sentence Transformers"] },
  { title: "Tools & platforms to explore", Icon: Wrench, items: ["Claude", "Git", "Cursor", "Jira", "Notion AI", "REST APIs", "OpenAI CLIP"], learning: true },
];

const examples = [
  { title: "Requirements & stakeholder alignment", detail: "Translate a hiring brief into evidence requirements and review criteria.", href: talent.href + "#requirements" },
  { title: "Generative AI, LLMs & RAG", detail: "Explore source retrieval, grounded responses and validation through MF Facts.", href: mutualFunds.href + "#architecture" },
  { title: "AI product management", detail: "Define repeat-booking metrics and recommendation guardrails.", href: urban.href + "#measurement" },
  { title: "Prompt engineering", detail: "Guide source selection and insufficient-evidence responses.", href: mutualFunds.href + "#prompt-engineering" },
  { title: "AI product discovery", detail: "Compare interviews with patterns in public reviews to prioritise a prototype.", href: urban.href + "#priorities" },
  { title: "Business objective definition", detail: "Connect the 90-day repeat-booking objective to measurable product outcomes.", href: urban.href + "#goal" },
  { title: "Product discovery & prioritisation", detail: "Use customer research and prioritisation to select a testable solution.", href: urban.href + "#priorities" },
  { title: "Documentation & research evidence", detail: "Review the supporting research, evidence log and project materials.", href: urban.href + "#materials" },
  { title: "AI evaluation", detail: "Test when an assistant should answer, clarify or decline.", href: mutualFunds.href + "#validation" },
];

export default function Skills() {
  return (
    <section id="skills" className="toolkit-band" aria-labelledby="skills-title">
      <div className="wrap toolkit-inner">
        <div className="toolkit-heading">
          <h2 id="skills-title">My product &amp; AI toolkit<span className="dot">.</span></h2>
          <p>Methods I’ve practiced or studied, platforms used in my projects, and tools I’m still exploring.</p>
        </div>
        <div className="toolkit-grid">
          {toolkit.map(({ title, Icon, items, learning }) => (
            <article key={title} className="toolkit-card" style={learning ? { gridColumn: "1 / -1" } : undefined}>
              <Icon aria-hidden="true" />
              <h3>{title}</h3>
              {learning && <p className="learning-note">Exploring and building familiarity</p>}
              <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
            </article>
          ))}
        </div>
        <h3 className="evidence-title">See skills in action</h3>
        <div className="evidence-grid">
          {examples.map(({ title, detail, href }) => (
            <Link prefetch={false} key={title} href={href}><h4>{title} <ArrowUpRight aria-hidden="true" /></h4><p>{detail}</p></Link>
          ))}
        </div>
      </div>
    </section>
  );
}
