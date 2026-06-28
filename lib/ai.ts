import { GoogleGenAI } from "@google/genai";
import { interviewReportSchema } from "@/schemas/interviewReportSchema";
import { z } from "zod";

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLGEN_API_KEY!,
});

interface IGenerateInterviewReportParams {
  resume: string;
  jobDescription: string;
  selfDescription: string;
}

const generateInterViewReport = async ({
  resume,
  jobDescription,
  selfDescription,
}: IGenerateInterviewReportParams) => {
  const prompt = `Based on the following resume, job description, and self-description, please generate an interview report that includes the match score between the candidate and the job, a list of technical questions that can be asked in the interview along with the intention behind asking each question and how to answer them, a list of behavioral questions that can be asked in the interview along with the intention behind asking each question and how to answer them, a list of skill gaps that the candidate has for the job along with the severity of each skill gap, and a preparation plan for the candidate to prepare for the interview which includes the day, focus, and tasks for each day.

    Resume: ${resume}
    Job Description: ${jobDescription}
    Self Description: ${selfDescription}`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-lite",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseJsonSchema: z.toJSONSchema(interviewReportSchema),
    },
  });
  
  try {
    return JSON.parse(response.text ?? "{}");
  } catch (error) {
    console.error("Gemini response parsing failed. Response text:", response.text);
    throw new Error("AI engine generated invalid report data format. Please try again.");
  }
};

export { generateInterViewReport };
