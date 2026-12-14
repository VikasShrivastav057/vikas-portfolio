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

export const filters = ["All work", "AI Product Management", "AI Business Analysis", "Prompt Engineering"] as const;
export type Filter = (typeof filters)[number];

export type Project = {
  href: string;
  title: string;
  category: string;
  summary: string;
  tags: Filter[];
  theme: "urban" | "facts" | "voice" | "talent" | "lab";
  demo?: string;
  demoLabel?: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    ...urban,
    title: "Urban Company",
    category: "NextLeap graduation project",
    summary: "Could a simpler way to choose a home service bring customers back within 90 days? I traced the friction from customer interviews to a working guide.",
    tags: ["AI Product Management", "AI Business Analysis"],
    theme: "urban",
  },
  {
    ...mutualFunds,
    title: "MF Facts",
    category: "NextLeap · AI & retrieval",
    summary: "How I scoped a facts-only assistant for three HDFC funds, designed prompts for source selection and tested when to answer, clarify or decline.",
    tags: ["AI Business Analysis", "Prompt Engineering"],
    theme: "facts",
  },
  {
    href: voice.href,
    title: "ChatGPT Voice",
    category: "NextLeap · Mobile UX",
    summary: "A correction flow for people who dictate long prompts and want to check a misheard word before sending.",
    tags: ["AI Product Management"],
    theme: "voice",
  },
  {
    ...talent,
    title: "TalentRank AI",
    category: "Independent · Recruitment",
    summary: "A recruiting workspace that links a match score to résumé evidence. A Salesforce reporting example shows how to turn missing details into interview questions.",
    tags: ["AI Business Analysis", "Prompt Engineering"],
    theme: "talent",
    demoLabel: "Recruiter sign-in",
  },
  {
    ...lab,
    title: "PM Learning Lab",
    category: "Independent · Education",
    summary: "An AI tutor that helps learners apply 52 lessons to seven cases. Its prompt tells it to point out missing information in a worked example.",
    tags: ["AI Product Management", "Prompt Engineering"],
    theme: "lab",
    demoLabel: "Open course",
  },
];
