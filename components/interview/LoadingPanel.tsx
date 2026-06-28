import {
  CheckCircle2,
  Terminal,
} from "lucide-react";

import { PROCESSING_STEPS } from "@/constants/interview";

interface LoadingPanelProps {
  loadingStep: number;
}


export default function LoadingPanel({
  loadingStep,
}: LoadingPanelProps) {
  const progress =
    ((loadingStep + 1) / PROCESSING_STEPS.length) * 100;

  return (
    <div className="rounded-2xl border border-emerald-500/20 bg-zinc-950/80 p-8 shadow-2xl backdrop-blur-xl relative overflow-hidden transition-all duration-300 min-h-[500px] flex flex-col justify-between">
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500 to-transparent animate-pulse" />

      <div className="space-y-6 my-auto text-center py-8">
        <div className="relative inline-flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-emerald-500/30 animate-ping opacity-30" />

          <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-400/30">
            <Terminal className="h-6 w-6 text-emerald-400 animate-pulse" />
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-white tracking-tight">
            Synthesizing Studio Environment
          </h3>

          <p className="text-xs text-zinc-400 max-w-sm mx-auto">
            Our intelligence pipeline is analyzing your profile inputs.
            This takes up to 10 seconds.
          </p>
        </div>

        <div className="max-w-md mx-auto text-left bg-zinc-900/60 border border-zinc-800/80 rounded-xl p-4 space-y-3 font-mono text-xs">
          <div className="flex items-center justify-between text-emerald-400 pb-1.5 border-b border-zinc-800">
            <span>SYSTEM CONSOLE</span>

            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          </div>

          <div className="space-y-2 text-zinc-400">
            {PROCESSING_STEPS.map((step, idx) => {
              const isDone = loadingStep > idx;
              const isCurrent = loadingStep === idx;

              return (
                <div
                  key={step}
                  className={`flex items-start gap-2.5 transition-all duration-300 ${
                    isDone
                      ? "text-zinc-500"
                      : isCurrent
                      ? "text-emerald-300 font-medium"
                      : "text-zinc-700"
                  }`}
                >
                  <span className="mt-0.5">
                    {isDone ? (
                      <CheckCircle2 className="h-3.5 w-3.5 text-zinc-600 shrink-0" />
                    ) : isCurrent ? (
                      <div className="h-3 w-3 rounded-full border-2 border-emerald-400 border-t-transparent animate-spin shrink-0" />
                    ) : (
                      <div className="h-3.5 w-3.5 rounded-full border border-zinc-800 shrink-0" />
                    )}
                  </span>

                  <span>{step}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-1.5 max-w-xs mx-auto">
          <div className="flex justify-between text-2xs text-zinc-500 font-mono">
            <span>ANALYSIS IN PROGRESS</span>
            <span>{Math.round(progress)}%</span>
          </div>

          <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      <div className="border-t border-zinc-900 pt-4 text-center">
        <p className="text-3xs text-zinc-500 font-mono tracking-widest uppercase">
          Secured through local context analysis
        </p>
      </div>
    </div>
  );
}