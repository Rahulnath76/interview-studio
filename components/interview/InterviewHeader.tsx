import { ArrowRight, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";

export const InterviewHeader = () => {
  const router = useRouter();
  return (
    <header className="border-b border-zinc-800/60 bg-zinc-950/40 backdrop-blur-md sticky top-0 z-40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10 border border-emerald-500/20">
            <Sparkles className="h-4.5 w-4.5 text-emerald-400" />
          </div>
          <div>
            <span className="text-sm font-semibold tracking-wide text-zinc-100">
              Interview Studio
            </span>
            <span className="ml-2 text-xs px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 font-mono">
              v2.1
            </span>
          </div>
        </div>
        <button
          onClick={() => router.push("/dashboard")}
          className="text-xs font-medium text-zinc-400 hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer"
        >
          Go to Dashboard <ArrowRight className="h-3 w-3" />
        </button>
      </div>
    </header>
  );
};
