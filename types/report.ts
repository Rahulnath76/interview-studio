export type SkillGap = {
  skill: string;
  severity: "low" | "medium" | "high";
};

export type PlanDay = {
  day: number;
  focus: string;
  tasks: string[];
};

export type ReportItem = {
  _id: string;
  title: string;
  jobDescription: string;
  selfDescription: string;
  matchScore: number;
  createdAt: string;
  skillGaps?: SkillGap[];
  preparationPlan?: PlanDay[];
};