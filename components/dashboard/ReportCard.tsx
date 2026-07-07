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

  let displayTitle = report.title || "Untitled Blueprint";
  let displaySubtitle = "";

  if (report.jobDescription) {
    const roleMatch = report.jobDescription.match(/\[Role:\s*([^\]]+)\]/i);
    const skillsMatch = report.jobDescription.match(/\[Key Skills:\s*([^\]]+)\]/i);

    if (roleMatch && (displayTitle === "Interview Report" || !report.title)) {
      displayTitle = roleMatch[1].trim();
      displaySubtitle = "Interview Calibration Report";
    }

    if (skillsMatch) {
      displaySubtitle = displaySubtitle 
        ? `${displaySubtitle} • ${skillsMatch[1].trim()}`
        : `Skills: ${skillsMatch[1].trim()}`;
    }
  }

  const description = displaySubtitle || report.jobDescription || "No job brief outline was cached for this profile reference.";

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-emerald-400";
    if (score >= 55) return "text-amber-400";
    return "text-rose-400";
  };

  return (
    <div
      onClick={() => router.push(`/interview/${report._id}`)}
      className="group relative rounded-2xl border border-zinc-900 hover:border-zinc-800 bg-zinc-950/40 backdrop-blur-md p-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between transition-all duration-300 hover:bg-zinc-900/10 cursor-pointer shadow-sm hover:shadow-md"
    >
      <div className="absolute left-0 top-3 bottom-3 w-[3px] rounded-r bg-emerald-500/0 group-hover:bg-emerald-400/80 transition-all duration-300" />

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

        <p className="text-xs text-zinc-400 leading-relaxed line-clamp-1">
          {description}
        </p>

        {report.skillGaps &&
          report.skillGaps.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="text-[10px] text-zinc-500 font-medium">
                Gaps flagged:
              </span>

              {report.skillGaps
                .slice(0, 4)
                .map((gap, index) => (
                  <span
                    key={index}
                    className="text-[10px] px-2 py-0.5 rounded-full bg-zinc-900/60 border border-zinc-800/80 text-zinc-300 font-medium"
                  >
                    {gap.skill}
                  </span>
                ))}

              {report.skillGaps.length > 4 && (
                <span className="text-[10px] text-zinc-500 font-medium">
                  +{report.skillGaps.length - 4} more
                </span>
              )}
            </div>
          )}
      </div>

      <div className="flex items-center gap-4 sm:flex-col sm:items-end justify-between border-t border-zinc-900/60 sm:border-t-0 pt-4 sm:pt-0 shrink-0">
        <div className="text-left sm:text-right">
          <p className="text-[10px] text-zinc-550 font-medium">
            Fit Metric
          </p>

          <p className={`text-xl font-bold font-mono tracking-tight ${getScoreColor(report.matchScore)} mt-0.5 leading-none`}>
            {report.matchScore}%
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={(e) =>{ 
              e.stopPropagation();
              onDelete(report._id)
            }}
            className="p-2 rounded-lg text-zinc-500 hover:text-rose-400 hover:bg-rose-500/10 transition cursor-pointer"
            title="Delete report"
          >
            <Trash2 className="h-4 w-4" />
          </button>

          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900/50 text-zinc-400 group-hover:border-emerald-500/30 group-hover:bg-emerald-500/10 group-hover:text-emerald-400 border border-zinc-850 transition-all duration-300">
            <ChevronRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </div>
  );
}