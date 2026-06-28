"use client";

import { ChevronRight, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import type { ReportItem } from "@/types/report";

type ReportCardProps = {
  report: ReportItem;
  onDelete: (
    reportId: string,
  ) => void;
};

export default function ReportCard({
  report,
  onDelete,
}: ReportCardProps) {
  const router = useRouter();

  const displayTitle =
    report.title || "Untitled Interview Blueprint";

  return (
    <div
      onClick={() => router.push(`/interview/${report._id}`)}
      className="group relative rounded-2xl border border-zinc-850 hover:border-zinc-775 bg-zinc-950 p-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between transition-all hover:bg-zinc-900/20 cursor-pointer shadow-md hover:shadow-lg"
    >
      <div className="absolute left-0 top-3 bottom-3 w-[3px] rounded-r bg-emerald-500/0 group-hover:bg-emerald-400 transition-all" />

      <div className="space-y-2 max-w-2xl">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors leading-snug">
            {displayTitle}
          </h3>

          {report.createdAt && (
            <span className="text-[9px] font-mono text-zinc-500">
              •{" "}
              {new Date(report.createdAt).toLocaleDateString(
                "en-US",
                {
                  month: "short",
                  day: "numeric",
                }
              )}
            </span>
          )}
        </div>

        <p className="text-xs text-zinc-400 leading-relaxed line-clamp-2">
          {report.jobDescription ||
            "No job brief outline was cached for this position profile reference."}
        </p>

        {report.skillGaps &&
          report.skillGaps.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 pt-1.5">
              <span className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider">
                Gaps flagged:
              </span>

              {report.skillGaps
                .slice(0, 4)
                .map((gap, index) => (
                  <span
                    key={index}
                    className="text-[9px] px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-850 text-zinc-400 font-mono"
                  >
                    {gap.skill}
                  </span>
                ))}

              {report.skillGaps.length > 4 && (
                <span className="text-[9px] font-mono text-zinc-500">
                  +{report.skillGaps.length - 4} more
                </span>
              )}
            </div>
          )}
      </div>

      <div className="flex items-center gap-4 sm:flex-col sm:items-end justify-between border-t border-zinc-900 sm:border-t-0 pt-4 sm:pt-0 shrink-0">
        <div className="text-left sm:text-right">
          <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest leading-none">
            Fit Metric
          </p>

          <p className="text-xl font-bold font-mono tracking-tight text-white mt-1 leading-none">
            {report.matchScore}%
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={(e) =>{ 
              e.stopPropagation();
              onDelete(report._id)
            }}
            className="p-2 rounded-lg bg-zinc-900 border border-transparent hover:border-rose-500/20 hover:bg-rose-500/5 text-zinc-500 hover:text-rose-400 transition cursor-pointer"
            title="Delete report"
          >
            <Trash2 className="h-4 w-4" />
          </button>

          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 group-hover:bg-emerald-500 group-hover:text-zinc-950 transition-all border border-zinc-850">
            <ChevronRight className="h-4.5 w-4.5" />
          </span>
        </div>
      </div>
    </div>
  );
}