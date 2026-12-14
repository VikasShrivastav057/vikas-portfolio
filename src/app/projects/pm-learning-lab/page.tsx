import PortfolioStudy, { Flow, Reading, type Chapter } from "@/components/PortfolioStudy";
import { lab } from "@/lib/projects";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta(lab.href, "PM Learning Lab · Product education",
  "How 52 lessons, seven cases, a course-grounded tutor and assessment rules fit into a self-paced learning journey.");

const chapters: Chapter[] = [
  {
    id: "problem", label: "Learning problem", title: "A lesson needs somewhere to go",
    body: <>
      <p>When I started learning product management, a definition was easy to look up. Applying it to a decision took more work. I designed the lab for someone changing roles who wants to go from a topic to a case and back to the supporting lesson.</p>
      <p>The first version keeps product management, SQL and project delivery in one place. A learner can follow the course in order or revisit the concept they need for a case.</p>
    </>,
  },
  {
    id: "workflow", label: "Learning journey", title: "Link an answer back to a lesson",
    body: <>
      <Flow steps={["Read a lesson", "Try a case", "Ask the tutor", "Check understanding"]} />
      <p>The tutor links answers to course material. Generated replies depend on the configured model, and course-based answers remain available when it is unavailable. This keeps the learning path usable and gives readers a source they can inspect.</p>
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
    introduction="A self-paced course for people moving into product work, with case practice, lesson-linked answers and a final assessment."
    role="I organized the study journey, connected lessons to practice and used AI-assisted development to prototype the tutor and assessment flow."
    evidence="52 lessons and seven cases in the published course. Learning gains and completion rates are still unmeasured."
    links={[["Open the course", lab.demo], ["View GitHub", lab.repo]]} chapters={chapters} />;
}
