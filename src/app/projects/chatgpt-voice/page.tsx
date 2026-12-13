import type { Metadata } from "next";
import { StudyIntro, StudySection } from "@/components/PortfolioStudy";
import { voice } from "@/lib/nextleap";

export const metadata: Metadata = {
  title: "ChatGPT Voice Input | NextLeap Milestones 1–3",
  description: "A three-part product discovery and design concept for ChatGPT mobile voice input by Vikas Shrivastav.",
};

export default function VoiceCase() {
  return (
    <article className="portfolio-study">
      <StudyIntro
        label="NextLeap · Milestones 1–3"
        title="ChatGPT Voice Input"
        description="I explored the gap between trying voice input and using it regularly, then proposed a way to make voice transcripts easier to review and correct."
        facts={[
          { label: "Context", value: "India · ChatGPT mobile voice input" },
          { label: "Audience", value: "Young working professionals aged 21–30" },
          { label: "Deliverable", value: "Research, KPI tree and concept wireframes" },
        ]}
      />
      <div className="section-container study-grid study-grid-single">
        <div>
          <StudySection id="research" title="From voice adoption to editing friction">
            <p>The landscape review compared WhatsApp, Google Voice Search and ChatGPT. The milestone survey reported 87% awareness, 62% trial and 12% regular use. These are figures reported in the coursework sample.</p>
            <p>People described difficulties with background noise, accent recognition, and speaking at work or in public. Some still found voice faster for long prompts, especially when they could check the transcript before sending.</p>
          </StudySection>
          <StudySection id="concept" title="Make corrections visible and reversible">
            <p>The proposed Smart Voice Correction highlights words changed during transcription. Users could tap a change to accept it, undo it, select another suggestion, or edit the text manually. The concept prioritizes confidence in the final prompt before sending.</p>
            <p>I compared the proposal with a full voice draft review and a noise-aware input flow. The proposed experiment compares the current experience with Smart Voice Correction on voice starts, completion, drop-off and repeat use, with accuracy and app stability as checks.</p>
          </StudySection>
          <StudySection id="materials" title="Milestone PDFs">
            <div className="milestone-list">
              {voice.milestones.map((milestone) => (
                <article key={milestone.label}>
                  <p className="portfolio-kicker">{milestone.label}</p>
                  <h3>{milestone.title}</h3>
                  <p>{milestone.description}</p>
                  <a className="portfolio-text-link" href={milestone.href}>View {milestone.label.toLowerCase()} PDF <span aria-hidden="true">↗</span></a>
                </article>
              ))}
            </div>
          </StudySection>
        </div>
      </div>
    </article>
  );
}
