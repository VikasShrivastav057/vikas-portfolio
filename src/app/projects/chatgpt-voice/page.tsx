import PortfolioStudy, { Flow, Reading, type Chapter } from "@/components/PortfolioStudy";
import { External } from "@/components/Links";
import { voice } from "@/lib/nextleap";
import { siteConfig } from "@/lib/data";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta(voice.href, "ChatGPT Voice · Smart Voice Correction",
  "A three-part NextLeap study of mobile dictation in India, with research, an editing flow and original wireframes.");

const chapters: Chapter[] = [
  {
    id: "research", label: "Research", title: "Knowing about voice and trusting it are different",
    body: <>
      <p>I compared WhatsApp voice notes, Google Voice Search and ChatGPT voice input. Sending a voice note preserves the recording. Dictating a work prompt adds another task. The speaker needs to check whether the transcript says what they meant.</p>
      <p>I considered five groups and focused on young professionals aged 21–30 who write emails or long prompts on mobile. In the coursework survey, 87% reported awareness, 62% had tried voice and 12% used it regularly. The slides omit the sample size, so I treated those figures as exploratory.</p>
      <p>Respondents described noise, accent recognition and discomfort speaking near colleagues. Some valued speed on long prompts yet still reread the whole draft.</p>
    </>,
  },
  {
    id: "solution", label: "Interaction design", title: "Let the speaker inspect the change",
    body: <>
      <p>I compared full draft review, noise-aware input and highlighted corrections. Full review asks the user to scan everything. Noise detection helps in a loud room. I chose highlighted edits to address the moment someone doubts a specific word.</p>
      <Flow steps={["Dictate a prompt", "See changed words", "Keep, undo or edit", "Send when ready"]} />
      <Reading title="An illustrative correction"><p>“Write a <mark>brief</mark> for Monday.” If the app changed “brie” to “brief,” tapping the highlight would reveal the original wording, alternatives and a manual edit. The user controls the final text.</p></Reading>
      <p>Highlighting every small adjustment could introduce more work. I would start with meaning-changing edits, preserve text entry and test whether the highlights themselves distract people.</p>
    </>,
  },
  {
    id: "testing", label: "Proposed test", title: "Measure what happens after dictation",
    body: <>
      <p>Compare standard dictation with highlighted corrections. For users who start voice input, measure the proportion who send the prompt, then check repeat voice use a week later. Track correction time, wrong changes left in the final prompt, abandonment and crashes.</p>
      <p>A faster send with more meaning errors would be a reason to revise the design. Speaking in public remains a separate barrier.</p>
    </>,
  },
  {
    id: "materials", label: "Milestone PDFs", title: "From landscape to wireframe",
    body: <div className="documents">{voice.milestones.map(m => (
      <div key={m.href}><External href={m.href}>{m.label} · {m.title} (PDF)</External><p>{m.description}</p></div>
    ))}</div>,
  },
];

export default function Voice() {
  return <PortfolioStudy title="ChatGPT Voice" category="NextLeap · Milestones 1–3 · Independent concept"
    introduction="When a long prompt contains a single misheard word, how can the speaker fix it without having to read every line again?"
    role="I compared voice habits, chose a user segment, weighed three approaches and sketched the correction flow."
    evidence="Three coursework documents including a wireframe and experiment plan. Adoption and accuracy effects are unmeasured."
    links={[["Original UX teardown (PDF)", voice.milestones[0].href], ["View wireframes (PDF)", voice.milestones[2].href], ["User research (PDF)", voice.milestones[1].href], ["Official NextLeap portfolio", siteConfig.nextleapPortfolio]]} chapters={chapters} />;
}
