import { ArrowRight, Sparkles, Settings } from "lucide-react";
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
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push("/profile")}
            className="text-xs font-medium text-zinc-400 hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
          >
            <Settings className="h-3.5 w-3.5" /> Profile Settings
          </button>
          <button
            onClick={() => router.push("/dashboard")}
            className="text-xs font-medium text-zinc-400 hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            Go to Dashboard <ArrowRight className="h-3 w-3" />
          </button>
        </div>
      </div>
    </header>
  );
};
