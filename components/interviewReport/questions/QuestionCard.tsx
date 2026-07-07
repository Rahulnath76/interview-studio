import {
  Bookmark,
  Check,
  Copy,
} from "lucide-react";

import { useClipboard } from "@/hooks/useClipboard";
import type { Question } from "@/types/interview";

type QuestionCardProps = {
  question: Question;
  index: number;
  variant: "emerald" | "amber";
};

export const QuestionCard = ({
  question,
  index,
  variant
}: QuestionCardProps) => {
  const { copiedText, handleCopy } = useClipboard();

  const badgeStyles =
    variant === "emerald"
      ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
      : "border-amber-500/20 bg-amber-500/10 text-amber-400";

  const glowDotStyles =
    variant === "emerald"
      ? "bg-emerald-400"
      : "bg-amber-400";

  const keyIdentifier = `${variant}-${index}`;

  return (
    <div className="rounded-xl border border-zinc-900 bg-zinc-950/20 p-4 space-y-4 hover:border-zinc-800 hover:bg-zinc-900/10 transition-all duration-200">
      <div className="flex gap-3">
        <span
          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded text-2xs font-mono font-bold ${badgeStyles}`}
        >
          {index + 1}
        </span>

        <h4 className="text-xs font-bold text-white leading-relaxed pt-0.5">
          {question.question}
        </h4>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 pl-9 pt-3 border-t border-zinc-900/60">
        <div className="space-y-1">
          <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-1.5 font-mono">
            <span
              className={`h-1.5 w-1.5 rounded-full ${glowDotStyles}`}
            />
            Question Intention
          </span>

          <p className="text-xs text-zinc-400 leading-relaxed">
            {question.intention}
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-1.5 font-mono">
              <Bookmark className="h-3 w-3 text-zinc-500" />
              Answer Strategy
            </span>

            <button
              onClick={() =>
                handleCopy(
                  question.answer,
                  keyIdentifier
                )
              }
              className="cursor-pointer text-[10px] text-zinc-500 hover:text-white flex items-center gap-1 transition-all py-0.5 px-2 rounded hover:bg-zinc-900"
            >
              {copiedText === keyIdentifier ? (
                <>
                  <Check className="h-3 w-3 text-emerald-400" />
                  <span className="text-emerald-400">
                    Copied!
                  </span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  <span>Copy Strategy</span>
                </>
              )}
            </button>
          </div>

          <p className="text-xs text-zinc-350 leading-relaxed bg-zinc-900/20 border border-zinc-900/60 p-3 rounded-lg">
            {question.answer}
          </p>
        </div>
      </div>
    </div>
  );
}