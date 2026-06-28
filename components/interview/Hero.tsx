import { Sparkles } from "lucide-react";

export const Hero = () => {
  return (
    <div className="lg:sticky lg:top-28 space-y-8">
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-3 py-1 text-xs font-medium text-emerald-400">
          <Sparkles className="h-3 w-3 animate-pulse" />
          AI Interview Assistant
        </div>

        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white leading-[1.15]">
          Turn your resume & goals into a{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">
            targeted prep plan
          </span>
          .
        </h1>

        <p className="text-base text-zinc-400 leading-relaxed max-w-lg">
          Upload your resume, add your target position details, and share your
          background. Our AI assistant highlights potential skill gaps, creates custom mock questions, and generates a daily study schedule.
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
                Analyze Resume
              </h4>
              <p className="text-xs text-zinc-400 mt-1">
                Compare your resume directly with the target job requirements.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-500/10 border border-teal-500/20 text-teal-400 font-mono text-sm font-bold">
              2
            </div>
            <div>
              <h4 className="text-sm font-medium text-zinc-200">
                Identify Skill Gaps
              </h4>
              <p className="text-xs text-zinc-400 mt-1">
                Find key areas of focus and potential interview questions.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-mono text-sm font-bold">
              3
            </div>
            <div>
              <h4 className="text-sm font-medium text-zinc-200">
                Study & Prepare
              </h4>
              <p className="text-xs text-zinc-400 mt-1">
                Review custom technical/behavioral question guides and follow a daily study roadmap.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats Banner */}
      <div className="grid grid-cols-3 gap-4 border-t border-zinc-800/60 pt-6">
        <div>
          <p className="text-2xl font-semibold text-white">96%</p>
          <p className="text-xs text-zinc-500 mt-0.5">Match Accuracy</p>
        </div>
        <div>
          <p className="text-2xl font-semibold text-white">100+</p>
          <p className="text-xs text-zinc-500 mt-0.5">Roles Supported</p>
        </div>
        <div>
          <p className="text-2xl font-semibold text-white">&lt; 1m</p>
          <p className="text-xs text-zinc-500 mt-0.5">Analysis Time</p>
        </div>
      </div>
    </div>
  );
};
