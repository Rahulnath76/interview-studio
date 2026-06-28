import { Sparkles } from "lucide-react";

export const Hero = () => {
  return (
    <div className="lg:sticky lg:top-28 space-y-8">
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-3 py-1 text-xs font-medium text-emerald-400">
          <Sparkles className="h-3 w-3 animate-pulse" />
          Next-Gen Recruitment Intelligence
        </div>

        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white leading-[1.15]">
          Turn your resume & goals into an{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">
            actionable blueprint
          </span>
          .
        </h1>

        <p className="text-base text-zinc-400 leading-relaxed max-w-lg">
          Upload your resume, add your target position details, and tell us
          about your experience. Our specialized analyzer formats custom mock
          interviews and prep roadmaps instantly.
        </p>
      </div>

      {/* Structured Steps Visuals */}
      <div className="space-y-4 bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-6 backdrop-blur-sm">
        <h3 className="text-sm font-semibold text-zinc-300 uppercase tracking-wider">
          How it works
        </h3>

        <div className="grid gap-4">
          <div className="flex gap-4">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-sm font-bold">
              1
            </div>
            <div>
              <h4 className="text-sm font-medium text-zinc-200">
                Parse & Align
              </h4>
              <p className="text-xs text-zinc-400 mt-1">
                Directly analyze your PDF file parameters against the job&apos;s
                core responsibilities.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-500/10 border border-teal-500/20 text-teal-400 font-mono text-sm font-bold">
              2
            </div>
            <div>
              <h4 className="text-sm font-medium text-zinc-200">
                Isolate Skill Gaps
              </h4>
              <p className="text-xs text-zinc-400 mt-1">
                Determine where your expertise might meet pushback or detailed
                questioning.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-mono text-sm font-bold">
              3
            </div>
            <div>
              <h4 className="text-sm font-medium text-zinc-200">
                Prepare & Excel
              </h4>
              <p className="text-xs text-zinc-400 mt-1">
                Unlock tailored question guides and an adaptive daily study
                companion.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats Banner */}
      <div className="grid grid-cols-3 gap-4 border-t border-zinc-800/60 pt-6">
        <div>
          <p className="text-2xl font-semibold text-white">96%</p>
          <p className="text-xs text-zinc-500 mt-0.5">Report Precision</p>
        </div>
        <div>
          <p className="text-2xl font-semibold text-white">100+</p>
          <p className="text-xs text-zinc-500 mt-0.5">Roles Supported</p>
        </div>
        <div>
          <p className="text-2xl font-semibold text-white">&lt; 1m</p>
          <p className="text-xs text-zinc-500 mt-0.5">Average Turnaround</p>
        </div>
      </div>
    </div>
  );
};
