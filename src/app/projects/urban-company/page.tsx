import Image from "next/image";
import type { Metadata } from "next";
import { StudyIntro, StudyLinks, StudySection } from "@/components/PortfolioStudy";
import { urban } from "@/lib/nextleap";

export const metadata: Metadata = {
  title: "Urban Company | Help Me Choose",
  description: "Vikas Shrivastav’s NextLeap graduation project on 90-day repeat service completion, AI-powered discovery, and guided service selection.",
};

const sections = [
  ["goal", "Business goal"],
  ["discovery", "Discovery engine"],
  ["research", "User research"],
  ["priorities", "Prioritization"],
  ["prototype", "Prototype"],
  ["testing", "Testing"],
  ["measurement", "Success metrics"],
  ["materials", "Project materials"],
];

export default function UrbanCompanyCase() {
  return (
    <article className="portfolio-study">
      <StudyIntro
        label="NextLeap graduation project · Consumer growth"
        title="Urban Company — Help Me Choose"
        description="I explored why home-service customers book elsewhere or postpone their next booking, then prototyped a guide to help returning customers choose a suitable service."
        links={[{ label: "Try the live demo", href: urban.demo }, { label: "View the 10-slide deck", href: urban.deck }]}
        facts={[
          { label: "Role", value: "Product research, prioritization and prototyping" },
          { label: "Research sources", value: "1,500 reviews, survey and interviews" },
          { label: "Scope", value: "Independent fellowship project" },
        ]}
      />
      <div className="section-container study-grid">
        <aside className="study-index">
          <nav aria-label="On this page">
            <p>On this page</p>
            <ul>{sections.map(([id, label]) => <li key={id}><a href={"#" + id}>{label}</a></li>)}</ul>
          </nav>
        </aside>
        <div>
          <StudySection id="goal" title="The 90-day business goal">
            <p>Urban Company connects customers with home-service professionals across categories such as cleaning, salon, AC repair, and plumbing. The fellowship brief asked how to increase repeat service completion through customer-side changes, with existing prices and professional policies in place.</p>
            <p className="study-callout"><strong>Primary KPI.</strong> The percentage of eligible anchor customers who complete another qualifying booking within 90 days. Each customer enters the cohort once through their first core service completion in the anchor month. InstaHelp is excluded from the anchor cohort. Redos, warranty visits and refunded bookings are excluded from qualifying repeats.</p>
            <ol className="study-flow" aria-label="KPI tree funnel">
              <li>Customer returns</li><li>Starts a booking</li><li>Confirms a slot</li><li>Completes service</li>
            </ol>
            <p>The brief estimated that repeat customers generated about 84% of net transaction value. I treated another genuine service need as context for reading the funnel. At each stage I tracked the share moving forward, from app revisit and booking initiation through confirmation and completion.</p>
          </StudySection>

          <StudySection id="discovery" title="What 1,500 reviews revealed">
            <p>The AI Discovery Engine applied structured labels to public Google Play reviews across service category, issue, journey stage, repeat intent and switching evidence. I kept review IDs traceable and reviewed a 20-item sample to check and correct labels.</p>
            <dl className="study-stat-grid">
              <div><dt>Support</dt><dd>197</dd></div>
              <div><dt>Availability</dt><dd>168</dd></div>
              <div><dt>Service quality</dt><dd>127</dd></div>
            </dl>
            <p>These counts include both primary and secondary issue tags in the saved analysis. Public reviews overrepresent people motivated to post and miss many customers who quietly leave. To investigate selection friction and genuine repeat needs, I looked at customer interviews and survey responses.</p>
            <p>The original blind review agreed on 16 of 19 comparable items. The corrected labels matched all 20 after review. The corrected comparison includes manual amendments.</p>
            <StudyLinks links={[{ label: "Open Discovery Engine", href: urban.engine }, { label: "Read AI evidence log", href: "https://github.com/VikasShrivastav057/urban-company-discovery-studio/blob/main/AI_EVIDENCE_LOG.md" }]} />
          </StudySection>

          <StudySection id="research" title="When a local provider feels easier">
            <p>Of 20 survey entries, 13 respondents had a full 90-day window and gave a definite answer. Four of those 13 (30.8%) reported booking again within 90 days of their first service. In a separate, untimed question, four of the nine non-repeat respondents chose Urban Company when they next needed the same service, three chose a local provider, one contacted the same professional directly, and one chose another platform.</p>
            <p>I used 12 interview records, including five aligned with the selection-friction segment on reported responses. One had approximate recency. Interviews and survey answers were self-reported, and the survey measured reported bookings. The proposed experiment measures completed transactions.</p>
            <p className="study-callout"><strong>Target customer.</strong> Someone who has another genuine home-service need within 90 days and finds it hard to choose among similar or partial packages. The deck’s Adarsh persona illustrates the problem. A customer might know they need their home cleaned and still struggle to identify which package covers the job.</p>
            <p>Other customers cited unexpected charges, availability or lost trust after a service. Those findings helped set the scope of what a selection guide could address.</p>
          </StudySection>

          <StudySection id="priorities" title="Why I chose guided selection">
            <p>I prioritized the moment when a returning customer understands the job they need done and has trouble matching it to the right package. The impact and effort ratings reflect product hypotheses.</p>
            <div className="study-table-wrap">
              <table className="study-table">
                <thead><tr><th scope="col">Option</th><th scope="col">Impact</th><th scope="col">Effort</th></tr></thead>
                <tbody>
                  <tr><th scope="row">Help Me Choose</th><td>High</td><td>Medium</td></tr>
                  <tr><th scope="row">Book Again</th><td>Medium</td><td>Low</td></tr>
                  <tr><th scope="row">Compare packages</th><td>Medium</td><td>Medium</td></tr>
                  <tr><th scope="row">Personalized homepage</th><td>Uncertain</td><td>High</td></tr>
                </tbody>
              </table>
            </div>
            <p>Help Me Choose serves unfamiliar needs. Book Again is a shortcut for customers who already know the service they want. Comparing up to three options supports decisions once users have a shortlist.</p>
          </StudySection>

          <StudySection id="prototype" title="From a service need to a suitable option">
            <ol className="study-flow" aria-label="Prototype journey">
              <li>Describe a need</li><li>Match or clarify</li><li>Compare scope</li><li>Preview booking</li>
            </ol>
            <p>The Streamlit prototype accepts natural-language requests in English and common Hindi or Hinglish. It shows available catalogue details such as estimated duration, listed pricing, scope and exclusions; asks follow-up questions for ambiguity; and can abstain when evidence is insufficient. The Delhi NCR flow has a simulated checkout. Other supported locations can browse regional listings, and official Urban Company pages provide current prices and availability.</p>
            <div className="study-screens">
              <figure><Image src="/work/urban-company-search.jpg" alt="Six home-service categories in an earlier Help Me Choose prototype" width={848} height={391} sizes="(min-width: 920px) 440px, 90vw" /><figcaption>Service discovery · Earlier prototype</figcaption></figure>
              <figure><Image src="/work/urban-company-results.jpg" alt="Earlier prototype result for a wash basin leak, showing a starting-price example and an official listing link" width={445} height={306} sizes="(min-width: 920px) 310px, 90vw" /><figcaption>Example result · Earlier prototype</figcaption></figure>
            </div>
            <p>The booking preview lets users choose a preferred date and time and see a simulated payment step. The journey hands off to the official Urban Company site for any real booking.</p>
          </StudySection>

          <StudySection id="testing" title="What changed after testing">
            <p>Across seven researcher-reported participants, six initially received a suitable match and all seven received one in their latest session. Three participants aligned with the primary target segment. The sessions spanned prototype versions.</p>
            <p>After a washing-machine repair request failed to match, I improved repair routing and retested the task. Other changes included clearer package scope, clarification for ambiguous queries, and checkout fixes. The deck records 9 of 9 targeted technical checks for v2.9.5. That check applies to the tested build.</p>
            <StudyLinks links={[{ label: "Read the technical QA summary", href: "https://github.com/VikasShrivastav057/urban-company-discovery-studio/blob/main/AI_EVIDENCE_LOG.md#final-release-regression-audit--13-december-2026" }, { label: "Read research and retest notes", href: urban.research }]} />
          </StudySection>

          <StudySection id="measurement" title="How I would measure impact">
            <p>Run a randomized comparison against manual browsing for eligible returning users, then follow both cohorts for the full 90 days. The proposed success target is a 10% relative increase in repeat completions. Retention impact remains unmeasured.</p>
            <p>The thresholds below are proposed evaluation targets. Keep manual browsing available and direct customers to current official details.</p>
            <ul className="study-list">
              <li><strong>Leading indicators.</strong> At least 90% correct recommendations and 85% appropriate selections, with median time to choose 30% lower than manual search.</li>
              <li><strong>AI guardrails.</strong> At least 95% correct next actions, at most 5% unnecessary recommendations, and zero unsupported factual claims in the audit.</li>
            </ul>
          </StudySection>

          <StudySection id="materials" title="Project materials">
            <StudyLinks links={[{ label: "View the 10-slide deck", href: urban.deck }, { label: "Try the live demo", href: urban.demo }, { label: "Open the GitHub repository", href: urban.repo }, { label: "Read anonymized research", href: urban.research }]} />
          </StudySection>
        </div>
      </div>
    </article>
  );
}
