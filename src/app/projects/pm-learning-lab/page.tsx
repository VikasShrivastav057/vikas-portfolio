import PortfolioStudy, { Flow, Reading, type Chapter } from "@/components/PortfolioStudy";
import { lab } from "@/lib/projects";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta(lab.href, "PM Learning Lab · AI tutoring and prompt engineering",
  "How 52 lessons, seven cases, a course-grounded tutor and assessment rules fit into a self-paced learning journey.");

const chapters: Chapter[] = [
  {
    id: "problem", label: "Learning problem", title: "A lesson needs somewhere to go",
    body: <>
      <p>As I explored AI product management, I found it easy to look up a definition and harder to apply it to a decision. I designed the lab for someone changing roles who wants to go from a topic to a case and back to the supporting lesson.</p>
      <p>The lab combines an AI tutor with lessons on discovery, SQL and project delivery. A learner can follow the course in order or revisit a concept while working through a case.</p>
    </>,
  },
  {
    id: "workflow", label: "Learning journey", title: "Link an answer back to a lesson",
    body: <>
      <Flow steps={["Read a lesson", "Try a case", "Ask the tutor", "Check understanding"]} />
      <h3>Prompt engineering for worked examples</h3>
      <p>The tutor’s prompt asks it to use the numbers and units in the lesson and show the calculation. If an example leaves out a value, the tutor should name what’s missing. Readers can check the linked lesson, even when the model is unavailable.</p>
      <Reading title="A testable rule"><p>The final assessment unlocks a completion certificate at 80%. A score below that threshold should leave the material open for review. A certificate records a course result and says little about on-the-job performance.</p></Reading>
    </>,
  },
  {
    id: "tradeoffs", label: "Scope & trade-offs", title: "Start without account setup",
    body: <>
      <p>The app uses a browser session to separate learner attempts, certificates and portfolio entries. It keeps the first visit short. A learner changing devices or clearing the session may lose access to earlier work.</p>
      <p>The server handles grading, and persistent files depend on private storage. I would prioritize reliable recovery before expanding the course catalogue.</p>
    </>,
  },
  {
    id: "evaluation", label: "Next test", title: "Can a learner apply the idea later?",
    body: <>
      <p>I would compare a lesson alone with the same lesson followed by a worked example. A week later, ask both groups to solve an unfamiliar case and score the reasoning against a common rubric.</p>
      <p>I’d track case completion and the quality of reasoning alongside abandonment, inaccurate tutor references and grading errors. The lesson and case counts describe the current content. Learning gains still need a separate study.</p>
    </>,
  },
];

export default function LearningLab() {
  return <PortfolioStudy category="Independent project · Learning design" title="PM Learning Lab"
    introduction="A self-paced course with an AI tutor that connects practice cases to the lessons behind each answer."
    role="I organized the study journey, connected lessons to practice and used AI-assisted development to prototype the tutor and assessment flow."
    evidence="52 lessons and seven cases in the published course. Learning gains and completion rates are still unmeasured."
    links={[["Open the course", lab.demo], ["View GitHub", lab.repo]]} chapters={chapters} />;
}
