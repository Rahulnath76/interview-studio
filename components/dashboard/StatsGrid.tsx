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
      {/* Card 1: Active Blueprints */}
      <div className="bg-zinc-950/40 backdrop-blur-md border border-zinc-900/85 rounded-2xl p-5 hover:border-zinc-800 transition-all duration-300 flex items-center justify-between group">
        <div className="space-y-1.5">
          <span className="text-xs font-medium text-zinc-450">
            Active Blueprints
          </span>
          <h3 className="text-3xl font-bold tracking-tight text-white font-mono">
            {totalCount}
          </h3>
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 group-hover:scale-105 transition-transform duration-200 shrink-0">
          <Briefcase className="h-5 w-5" />
        </div>
      </div>

      {/* Card 2: Avg Fit Compatibility */}
      <div className="bg-zinc-950/40 backdrop-blur-md border border-zinc-900/85 rounded-2xl p-5 hover:border-zinc-800 transition-all duration-300 flex items-center justify-between group">
        <div className="space-y-1.5">
          <span className="text-xs font-medium text-zinc-450">
            Avg Fit Compatibility
          </span>
          <h3 className="text-3xl font-bold tracking-tight text-emerald-400 font-mono">
            {averageScore}%
          </h3>
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400 group-hover:scale-105 transition-transform duration-200 shrink-0">
          <Award className="h-5 w-5" />
        </div>
      </div>

      {/* Card 3: Total Detected Gaps */}
      <div className="bg-zinc-950/40 backdrop-blur-md border border-zinc-900/85 rounded-2xl p-5 hover:border-zinc-800 transition-all duration-300 flex items-center justify-between group">
        <div className="space-y-1.5">
          <span className="text-xs font-medium text-zinc-450">
            Total Detected Gaps
          </span>
          <h3 className="text-3xl font-bold tracking-tight text-white font-mono">
            {totalGaps}
          </h3>
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 group-hover:scale-105 transition-transform duration-200 shrink-0">
          <TrendingUp className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}