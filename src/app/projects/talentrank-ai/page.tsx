import PortfolioStudy, { Flow, Reading, Resources, type Chapter } from "@/components/PortfolioStudy";
import { talent } from "@/lib/projects";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta(talent.href, "TalentRank AI · AI business analysis",
  "Explore how TalentRank AI turns technical requirements into résumé evidence and follow-up questions, with a Salesforce CRM reporting example.");

const chapters: Chapter[] = [
  {
    id: "problem", label: "Recruiter problem", title: "The same skill can mean two things",
    body: <>
      <p>A client might say “Tableau experience” when they need someone who has connected Tableau to a specific source and designed its data model. A list of tools tells me little about who did that work.</p>
      <p>In my recruiting work, I first clarify what the person will deliver. For TalentRank AI I took that same question into the review screen. For each requirement, what did the person actually describe doing?</p>
    </>,
  },
  {
    id: "requirements", label: "AI business analysis", title: "Keep the underlying evidence visible",
    body: <>
      <Flow steps={["Select a job", "Upload résumés", "Review evidence", "Record follow-ups"]} />
      <Reading title="Example requirement"><p>As a recruiter, I want to open the original résumé beside the analysis so I can check whether the evidence supports a match before I act on it.</p></Reading>
      <ul>
        <li>Keep the job description and the matching criteria attached to each review. Show matched details, missing evidence and suggested questions.</li>
        <li>Keep a candidate profile reusable across jobs. Recalculate the match against each role and preserve the review history.</li>
        <li>When a file fails, expose its status and let the user retry it without duplicating successful uploads.</li>
      </ul>
    </>,
  },
  {
    id: "salesforce", label: "Salesforce CRM", title: "What does “Salesforce experience” mean for this role?",
    body: <>
      <p>Consider a team that wants a Tableau report showing the value of open sales opportunities for each Salesforce account. A résumé that lists both tools leaves an important question open. Did the person build the dashboard, prepare the data or own both steps?</p>
      <h3>Questions for the client</h3>
      <ul>
        <li>Which opportunity stages count as open, and which amount should the report total?</li>
        <li>Should an account with no open opportunities appear with a zero balance?</li>
        <li>Who needs to see individual deals, and who only needs the total?</li>
      </ul>
      <Reading title="Example acceptance check">
        <p>An account has two open opportunities worth ₹40,000 and ₹60,000, plus one closed deal worth ₹25,000. The report should show two open deals totaling ₹1,00,000 for that account.</p>
      </Reading>
      <p><strong>Recruiter follow-up.</strong> “How did you link Account and Opportunity records, and how did you check that each deal was counted once?” I’d flag that question for review if the résumé only mentioned dashboards.</p>
    </>,
  },
  {
    id: "design", label: "Technical choices", title: "A percentage needs context",
    body: <>
      <p>The implementation fingerprints files to detect duplicates. It separates private file storage from structured profiles and job-level results. Recruiter notes stay separate from generated analysis.</p>
      <h3>Prompt engineering for résumé review</h3>
      <p>The prompt asks the model to compare one résumé with one job description. It gives more weight to responsibilities and project evidence than to isolated keywords. I’d test that instruction with two résumés that both mention Salesforce but describe different work.</p>
      <p>The score is a job-specific summary. It cannot establish a person’s ability or a hiring probability. If extraction fails or a résumé is silent, a reviewer needs to see the uncertainty and decide what to ask. The workflow reserves the decision for the recruiter.</p>
      <p>The public link opens the recruiter sign-in. The repository documents the intake flow and its fallback when AI capacity is unavailable.</p>
      <Resources links={[["Review the workflow on GitHub", talent.repo]]} />
    </>,
  },
  {
    id: "evaluation", label: "Validation plan", title: "Catch generic explanations before trusting a rank",
    body: <>
      <p>Earlier screens showed repeated match explanations and empty follow-up lists across different résumés. I would use synthetic pairs with the same job title but different project evidence to check whether the explanation changes for the right reason.</p>
      <p>For a ten-file test, I’d check parse failures, duplicate handling, whether scores reconcile with their components and how often a claim has a supporting passage. I’d also review cases where a qualified example was overlooked. Time saved and selection quality still need measurement.</p>
    </>,
  },
];

export default function Talent() {
  return <PortfolioStudy category="Independent project · Recruiting technology" title="TalentRank AI"
    introduction="A job match is useful to a recruiter only when they can check the evidence behind it. I designed this workflow around the follow-up conversation."
    role="I translated technical screening needs into intake, matching and review requirements and iterated on an AI-assisted prototype."
    evidence="A sign-in workspace and source code. Parsing quality and the usefulness of recommendations still need a controlled review."
    links={[["View GitHub", talent.repo], ["Recruiter sign-in", talent.demo]]} chapters={chapters} />;
}
