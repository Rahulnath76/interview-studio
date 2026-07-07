import { HelpCircle } from "lucide-react";
import { QuestionCard } from "./QuestionCard";
import type { Question } from "@/types/interview";

type Props = {
  title: string;
  questions: Question[];
  variant: "emerald" | "amber";
};

export const QuestionListSection = ({
  title,
  questions,
  variant,
}: Props) => {
  return (
    <div className="rounded-2xl border border-zinc-900 bg-zinc-950/40 backdrop-blur-md p-6 space-y-6 shadow-xl">
      <div className="flex items-center gap-2.5 pb-3 border-b border-zinc-900">
        <HelpCircle
          className={`h-5 w-5 ${
            variant === "emerald"
              ? "text-emerald-400"
              : "text-amber-400"
          }`}
        />

        <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
          {title}
        </h3>
      </div>

      <div className="space-y-4">
        {questions.map((question, index) => (
          <QuestionCard
            key={index}
            question={question}
            index={index}
            variant={variant}
          />
        ))}
      </div>
    </div>
  );
}