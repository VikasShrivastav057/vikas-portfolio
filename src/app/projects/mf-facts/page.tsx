import type { Metadata } from "next";
import { StudyIntro, StudyLinks, StudySection } from "@/components/PortfolioStudy";
import { mutualFunds } from "@/lib/nextleap";

export const metadata: Metadata = {
  title: "MF Facts | NextLeap Milestone 4",
  description: "A browser-based mutual fund facts assistant and companion local vector RAG implementation by Vikas Shrivastav.",
};

export default function MutualFundsCase() {
  return (
    <article className="portfolio-study">
      <StudyIntro
        label="NextLeap · Milestone 4"
        title="MF Facts"
        description="An independent Groww concept for answering one mutual fund fact at a time, with a source link and the date the evidence was checked."
        links={[{ label: "Open the live assistant", href: mutualFunds.demo }, { label: "View GitHub repository", href: mutualFunds.repo }]}
        facts={[
          { label: "Scope", value: "Three HDFC Mutual Fund schemes" },
          { label: "Evidence base", value: "22 public sources and 41 reviewed fact chunks" },
          { label: "Source snapshot", value: "30 September 2026" },
        ]}
      />
      <div className="section-container study-grid study-grid-single">
        <div>
          <StudySection id="scope" title="Make scheme facts easy to verify">
            <p>The prototype covers HDFC Large Cap Fund, HDFC Flexi Cap Fund and HDFC ELSS Tax Saver Fund. It answers supported questions about minimum SIP, plan-specific expense ratios, exit load, lock-in, risk labels, benchmarks and official directions for statements.</p>
            <p>Every response provides an official source link and a dated snapshot. The product limits answers to public facts and declines advice, performance comparisons and account-specific requests.</p>
          </StudySection>
          <StudySection id="approach" title="Two ways to retrieve evidence">
            <ul className="study-list">
              <li><strong>Hosted browser demo.</strong> Filters curated facts by scheme, plan and topic, ranks eligible matches with BM25, and assembles a short response from the matched evidence. Queries run in the browser.</li>
              <li><strong>Local vector RAG.</strong> Uses MiniLM embeddings, persistent ChromaDB, cosine retrieval and optional Ollama generation. The local code attaches a verified source and date to the selected evidence record.</li>
            </ul>
            <p>The repo documents both approaches and includes the source list, setup and evaluation cases.</p>
          </StudySection>
          <StudySection id="validation" title="Testing and guardrails">
            <p>The repo records 66 passing engine checks covering supported facts, plan ambiguity, citations, sensitive-input handling, out-of-scope requests and when to abstain. The snapshot date is shown in the demo so readers can check the current source before relying on it.</p>
            <StudyLinks links={[{ label: "Review evaluation results", href: mutualFunds.validation }, { label: "View the source inventory", href: mutualFunds.sources }]} />
          </StudySection>
          <StudySection id="materials" title="Project materials">
            <StudyLinks links={[
              { label: "Open public demo", href: mutualFunds.demo },
              { label: "Open original Vercel deployment", href: mutualFunds.deployment },
              { label: "Read project documentation", href: mutualFunds.details },
              { label: "Browse source code", href: mutualFunds.repo },
            ]} />
          </StudySection>
        </div>
      </div>
    </article>
  );
}
