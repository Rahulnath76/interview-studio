import {
  Brain,
  Calendar,
  HelpCircle,
  Layers,
} from "lucide-react";

export const PROCESSING_STEPS = [
    "Reading and parsing resume PDF structure...",
    "Extracting key competencies and work history...",
    "Analyzing job description requirements & must-haves...",
    "Comparing candidate alignment and calculating match percentage...",
    "Synthesizing high-yield technical and behavioral questions...",
    "Constructing tailored 7-day preparation sprints...",
    "Finalizing reports and generating custom dashboard space..."
  ];


export const JOB_DESCRIPTION_TEMPLATES = [
  {
    label: "Full Stack",
    value: `[Role: Senior Full Stack Engineer]
[Key Skills: React, Next.js, TypeScript, Go, System Design]
[Responsibilities: Scale platform APIs, lead core UI migration]`,
  },
  {
    label: "Product Manager",
    value: `[Role: Technical Product Manager]
[Key Skills: Product Roadmaps, SQL, Agile/Scrum, System Architecture]
[Responsibilities: Align engineering sprints with business goals]`,
  },
];


export const CANDIDATE_CONTEXT_TEMPLATES = [
  {
    label: "Highlight Architecture",
    value: `• Focus heavily on system architecture and cloud computing scale.
• Highlight teamwork, conflict resolution, and sprint leading.`,
  },
  {
    label: "Startup Focus",
    value: `• Emphasize fast-paced start-up execution and building MVPs from scratch.
• Address slight experience gaps in large enterprise compliance.`,
  },
];


export const REPORT_TABS = [
  {
    id: "overview",
    label: "Overview & Gaps",
    icon: Layers,
  },
  {
    id: "technical",
    label: "Technical Prep",
    icon: Brain,
  },
  {
    id: "behavioral",
    label: "Behavioral Alignment",
    icon: HelpCircle,
  },
  {
    id: "roadmap",
    label: "7-Day Roadmap",
    icon: Calendar,
  },
] 