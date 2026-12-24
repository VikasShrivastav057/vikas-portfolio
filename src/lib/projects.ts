import { mutualFunds, urban, voice } from "./nextleap";

export const talent = {
  href: "/projects/talentrank-ai",
  demo: "https://talentrank-ai.vikas057.chatgpt.site/",
  repo: "https://github.com/VikasShrivastav057/Talentrank-ai",
};
export const lab = {
  href: "/projects/pm-learning-lab",
  demo: "https://product-management-blush-psi.vercel.app/",
  repo: "https://github.com/VikasShrivastav057/Product-Management",
};

export type Project = {
  href: string;
  title: string;
  category: string;
  summary: string;
  theme: "urban" | "facts" | "voice" | "talent" | "lab";
  demo?: string;
  demoLabel?: string;
  repo?: string;
};

const cases = {
  urban: {
    ...urban,
    title: "Urban Company",
    category: "NextLeap graduation project",
    summary: "Could a simpler way to choose a service bring customers back within 90 days? I used AI to group reviews, interviewed customers and tested a service guide.",
    theme: "urban",
  },
  facts: {
    ...mutualFunds,
    title: "MF Facts",
    category: "NextLeap · AI & retrieval",
    summary: "I built a fund assistant that cites its sources. I tested when it should answer, ask for clarification or decline a question.",
    theme: "facts",
  },
  voice: {
    href: voice.href,
    title: "ChatGPT Voice",
    category: "NextLeap · Mobile UX concept",
    summary: "I compared ChatGPT mobile voice with WhatsApp voice notes and Google Voice Search, mapped adoption KPIs and designed a transcript-correction flow.",
    theme: "voice",
    demo: voice.milestones[2].href,
    demoLabel: "View wireframe (PDF)",
  },
  talent: {
    ...talent,
    title: "TalentRank AI",
    category: "Independent · Recruitment",
    summary: "A recruiting workspace that connects a match score to résumé evidence and suggests follow-up questions for a recruiter.",
    theme: "talent",
    demoLabel: "Recruiter sign-in",
  },
  lab: {
    ...lab,
    title: "PM Learning Lab",
    category: "Independent · Education",
    summary: "An AI tutor that helps learners apply 52 lessons to seven cases. Its prompt tells it to point out missing information in a worked example.",
    theme: "lab",
    demoLabel: "Open course",
  },
} satisfies Record<string, Project>;

export const projects: Project[] = Object.values(cases);

function example(project: Project, category: string, summary: string): Project {
  return { ...project, category, summary };
}

export const views = [
  { id: "all", label: "All work", projects },
  {
    id: "product", label: "AI Product Management",
    projects: [
      example(cases.urban, "AI product discovery",
        "Interviews showed why a repeat customer might need a different service. I tested a guide that starts with the new problem."),
      example(cases.voice, "Voice interaction design",
        "I compared three ways to review a transcript and chose a design that highlights changed words so the speaker can undo them."),
      example(cases.lab, "AI learning design",
        "I connected a tutor to 52 lessons and seven cases. My proposed test asks whether learners can apply an idea a week later."),
    ],
  },
  {
    id: "analysis", label: "AI Business Analysis",
    projects: [
      example(cases.talent, "Requirements analysis",
        "I turned a Salesforce reporting brief into evidence checks that distinguish dashboard work from data preparation."),
      example(cases.urban, "Service matching rules",
        "An AC that stops cooling needs a diagnosis. I mapped symptoms to service options and defined when to ask a follow-up question."),
      example(cases.facts, "Data validation",
        "I defined the plan, date and source each answer needs, then tested ambiguous questions against the fund records."),
    ],
  },
  {
    id: "prompts", label: "Prompt Engineering",
    projects: [
      example(cases.facts, "Source selection",
        "I asked a local model to select a verified record or decline. A fact for the wrong fund plan should never pass the check."),
      example(cases.talent, "Evidence-based prompts",
        "I designed the prompt to weigh project responsibilities more heavily than matching keywords and flag claims for review."),
      example(cases.lab, "Tutor instructions",
        "I instructed the tutor to use the lesson’s numbers, show its calculation and flag missing values before giving an answer."),
    ],
  },
] as const;

export const aiSkills = [
  {
    title: "Prompt engineering", project: cases.lab, anchor: "workflow",
    detail: "I wrote tutor instructions that show each calculation and flag missing numbers.",
  },
  {
    title: "AI review analysis", project: cases.urban, anchor: "discovery",
    detail: "I grouped 1,500 reviews by issue and checked the AI labels against the original comments.",
  },
  {
    title: "Retrieval & grounding", project: cases.facts, anchor: "architecture",
    detail: "I built a local RAG workflow that selects from 41 reviewed facts and attaches the source and date.",
  },
  {
    title: "Human review", project: cases.talent, anchor: "design",
    detail: "I designed a review step where recruiters can check the résumé evidence behind a match score.",
  },
  {
    title: "Voice UX design", project: cases.voice, anchor: "solution",
    detail: "I created a wireframe showing how to inspect, undo or edit a word that speech recognition may have changed.",
  },
  {
    title: "AI evaluation", project: cases.facts, anchor: "validation",
    detail: "I tested the browser assistant with 66 cases covering facts, citations, clarifications and refusals.",
  },
] as const;
