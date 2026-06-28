"use client";

import { Award, Briefcase, TrendingUp } from "lucide-react";

type StatsGridProps = {
  totalCount: number;
  averageScore: number;
  totalGaps: number;
};

export default function StatsGrid({
  totalCount,
  averageScore,
  totalGaps,
}: StatsGridProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <div className="rounded-2xl border border-zinc-850 bg-zinc-950 p-5 space-y-2 relative overflow-hidden">
        <div className="absolute top-0 right-0 h-12 w-12 bg-gradient-to-bl from-emerald-500/5 to-transparent rounded-bl-full pointer-events-none" />

        <div className="flex items-center gap-2 text-zinc-400 text-2xs font-semibold uppercase tracking-wider font-mono">
          <Briefcase className="h-4 w-4 text-emerald-400" />
          ACTIVE BLUEPRINTS
        </div>

        <div className="flex items-baseline justify-between pt-1">
          <span className="text-3xl font-bold font-mono tracking-tight text-white">
            {totalCount}
          </span>

          <span className="text-[10px] text-zinc-500">
            Calculated
          </span>
        </div>
      </div>

      <div className="rounded-2xl border border-zinc-850 bg-zinc-950 p-5 space-y-2 relative overflow-hidden">
        <div className="absolute top-0 right-0 h-12 w-12 bg-gradient-to-bl from-teal-500/5 to-transparent rounded-bl-full pointer-events-none" />

        <div className="flex items-center gap-2 text-zinc-400 text-2xs font-semibold uppercase tracking-wider font-mono">
          <Award className="h-4 w-4 text-teal-400" />
          AVG FIT COMPATIBILITY
        </div>

        <div className="flex items-baseline justify-between pt-1">
          <span className="text-3xl font-bold font-mono tracking-tight text-white">
            {averageScore}%
          </span>

          <span className="text-[10px] text-teal-400 font-medium">
            Industry Fit
          </span>
        </div>
      </div>

      <div className="rounded-2xl border border-zinc-850 bg-zinc-950 p-5 space-y-2 relative overflow-hidden">
        <div className="absolute top-0 right-0 h-12 w-12 bg-gradient-to-bl from-indigo-500/5 to-transparent rounded-bl-full pointer-events-none" />

        <div className="flex items-center gap-2 text-zinc-400 text-2xs font-semibold uppercase tracking-wider font-mono">
          <TrendingUp className="h-4 w-4 text-indigo-400" />
          TOTAL DETECTED GAPS
        </div>

        <div className="flex items-baseline justify-between pt-1">
          <span className="text-3xl font-bold font-mono tracking-tight text-white">
            {totalGaps}
          </span>

          <span className="text-[10px] text-zinc-500">
            To Prep
          </span>
        </div>
      </div>
    </div>
  );
}