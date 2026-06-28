export interface TemplateChip {
  label: string;
  value: string;
}

export interface TextareaSectionProps {
  value: string;
  onChange: (value: string) => void;
}

export type InterviewReport = {
  _id?: string;
  title?: string;
  jobDescription?: string;
  selfDescription?: string;
  matchScore?: number;
  technicalQuestions?: Question[];
  behaviorQuestions?: Question[];
  behavioralQuestions?: Question[]; 
  skillGaps?: SkillGap[];
  preparationPlan?: PlanDay[];
  createdAt?: string;
};


export type Question = {
  question: string;
  intention: string;
  answer: string;
};


export type SkillGap = {
  skill: string;
  severity: "low" | "medium" | "high";
};

export type PlanDay = {
  day: number;
  focus: string;
  tasks: string[];
};


export type TabType =
  | "overview"
  | "technical"
  | "behavioral"
  | "roadmap";
