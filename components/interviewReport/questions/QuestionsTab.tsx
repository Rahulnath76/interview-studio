import { QuestionListSection } from "./QuestionListSection";
import type { Question } from "@/types/interview";

type QuestionsTabProps = {
  title: string;
  questions: Question[];
  variant: "emerald" | "amber";
  emptyMessage: string;
};

export const QuestionsTab = ({
  title,
  questions,
  variant,
  emptyMessage,
}: QuestionsTabProps) => {
  return (
    <div className="space-y-6">
      {questions.length > 0 ? (
        <QuestionListSection
          title={title}
          questions={questions}
          variant={variant}
        />
      ) : (
        <div className="rounded-2xl border border-zinc-900 bg-zinc-950/40 backdrop-blur-md p-12 text-center">
          <p className="text-xs text-zinc-400">
            {emptyMessage}
          </p>
        </div>
      )}
    </div>
  );
}