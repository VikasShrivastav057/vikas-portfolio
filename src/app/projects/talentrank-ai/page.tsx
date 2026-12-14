import PortfolioStudy, { Flow, Reading, Resources, type Chapter } from "@/components/PortfolioStudy";
import { talent } from "@/lib/projects";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta(talent.href, "TalentRank AI · Recruiting workflows",
  "An independent product study on translating a technical job description into evidence a recruiter can verify.");

const chapters: Chapter[] = [
  {
    id: "problem", label: "Recruiter problem", title: "The same skill can mean two things",
    body: <>
      <p>A client might say “Tableau experience” when they need someone who has connected Tableau to a specific source and designed its data model. A list of tools tells me little about who did that work.</p>
      <p>In my recruiting work, I first clarify what the person will deliver. For TalentRank AI I took that same question into the review screen. For each requirement, what did the person actually describe doing?</p>
    </>,
  },
  {
    id: "requirements", label: "Requirements", title: "Keep the underlying evidence visible",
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
    id: "design", label: "Technical choices", title: "A percentage needs context",
    body: <>
      <p>The implementation fingerprints files to detect duplicates. It separates private file storage from structured profiles and job-level results. Recruiter notes stay separate from generated analysis.</p>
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
