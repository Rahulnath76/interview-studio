import { z } from "zod";

const interviewReportSchema = z.object({
  matchScore: z
    .number()
    .describe(
      "The match score between the candidate and the job. It is a number between 0 and 100."
    ),
  technicalQuestions: z
    .array(
      z.object({
        question: z
          .string()
          .describe("The technical question can be asked in the interview."),
        intention: z
          .string()
          .describe("The intention behind asking this technical question."),
        answer: z
          .string()
          .describe(
            "How to answer this technical question in the interview. What points should be covered in the answer and how to structure the answer."
          ),
      })
    )
    .describe(
      "A list of technical questions that can be asked in the interview, along with the intention behind asking each question and how to answer them."
    ),
  behaviorQuestions: z
    .array(
      z.object({
        question: z
          .string()
          .describe("The behavioral question can be asked in the interview."),
        intention: z
          .string()
          .describe("The intention behind asking this behavioral question."),
        answer: z
          .string()
          .describe(
            "How to answer this behavioral question in the interview. What points should be covered in the answer and how to structure the answer."
          ),
      })
    )
    .describe(
      "A list of behavioral questions that can be asked in the interview, along with the intention behind asking each question and how to answer them."
    ),
  skillGaps: z
    .array(
      z.object({
        skill: z
          .string()
          .describe("The skill that the candidate is lacking for the job."),
        severity: z
          .enum(["low", "medium", "high"])
          .describe(
            "The severity of the skill gap. It can be low, medium, or high."
          ),
      })
    )
    .describe(
      "A list of skill gaps that the candidate has for the job, along with the severity of each skill gap."
    ),
  preparationPlan: z
    .array(
      z.object({
        day: z
          .number()
          .describe("The day of the preparation plan. It can be 1, 2, 3, etc."),
        focus: z
          .string()
          .describe(
            "The focus of the preparation plan for that day. It can be technical questions, behavioral questions, or skill gaps."
          ),
        tasks: z
          .array(z.string())
          .describe(
            "A list of tasks that the candidate should do on that day to prepare for the interview."
          ),
      })
    )
    .describe(
      "A preparation plan for the candidate to prepare for the interview, which includes the day, focus, and tasks for each day."
    ),
});

export { interviewReportSchema };
