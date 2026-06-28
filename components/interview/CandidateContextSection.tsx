import { Layers } from "lucide-react";
import { CANDIDATE_CONTEXT_TEMPLATES } from "@/constants/interview";

interface CandidateContextSectionProps {
  value: string;
  onChange: (value: string) => void;
}

export default function CandidateContextSection({
  value,
  onChange,
}: CandidateContextSectionProps) {
  const injectTemplate = (text: string) => {
    onChange(
      value.trim()
        ? `${value}\n\n${text}`
        : text
    );
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wider flex items-center gap-1.5">
          <Layers className="h-3.5 w-3.5 text-emerald-400" />
          Candidate Context & Goals
        </label>

        <span className="text-[10px] text-zinc-500 font-mono">
          {value.length} chars
        </span>
      </div>

      <textarea
        className="w-full min-h-[110px] rounded-xl border border-zinc-800 bg-zinc-900/30 px-4 py-3 text-xs text-white placeholder:text-zinc-500 outline-none transition focus:border-emerald-500 focus:bg-zinc-900/50 resize-y leading-relaxed font-sans"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="E.g., I have 4 years of expertise with Node, but am light on AWS architecture. I want to highlight leadership aspects and master key design patterns..."
      />

      <div className="flex flex-wrap items-center gap-1.5 pt-1">
        <span className="text-[10px] text-zinc-500 font-mono mr-1">
          ADD CHIP:
        </span>

        {CANDIDATE_CONTEXT_TEMPLATES.map((template) => (
          <button
            key={template.label}
            type="button"
            onClick={() => injectTemplate(template.value)}
            className="px-2 py-1 rounded bg-zinc-900 border border-zinc-850 hover:bg-zinc-800 hover:border-zinc-700 text-[10px] text-zinc-400 hover:text-white transition-all font-mono cursor-pointer"
          >
            + {template.label}
          </button>
        ))}
      </div>
    </div>
  );
}