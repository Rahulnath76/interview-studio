import { Brain } from "lucide-react";

export const LoadingState = () => {
  return (
    <div className="min-h-screen bg-[#09090b] flex flex-col items-center justify-center font-sans px-4">
      <div className="relative text-center space-y-6">
        <div className="relative inline-flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-emerald-500/20 animate-ping opacity-25" />
          <div className="relative h-14 w-14 rounded-full bg-emerald-500/5 border border-emerald-400/20 flex items-center justify-center">
            <Brain className="h-6 w-6 text-emerald-400 animate-pulse" />
          </div>
        </div>
        <div className="space-y-1.5">
          <p className="text-xs font-mono tracking-widest text-emerald-400 font-bold uppercase">
            System Console
          </p>
          <p className="text-sm font-semibold text-zinc-300">
            Synchronizing Interview Intelligence Workspace...
          </p>
          <p className="text-[10px] text-zinc-500 max-w-xs mx-auto">
            This dynamic dynamic report pulls tailored diagnostics directly from
            your career assistant cloud.
          </p>
        </div>
      </div>
    </div>
  );
};
