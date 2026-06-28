import {
  Layers,
  Sparkles,
  TrendingUp,
} from "lucide-react";

import type { InterviewReport } from "@/types/interview";

const severityStyles = {
  low: "border-emerald-500/20 bg-emerald-500/5 text-emerald-400",
  medium: "border-amber-500/20 bg-amber-500/5 text-amber-400",
  high: "border-rose-500/20 bg-rose-500/5 text-rose-400",
};

type OverviewTabProps = {
  report: InterviewReport;
};

export const OverviewTab =({
  report,
}: OverviewTabProps) => {
  return (
    <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] items-start">
      <div className="space-y-6">
        <div className="rounded-2xl border border-zinc-850 bg-zinc-950 p-6 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-zinc-900">
            <TrendingUp className="h-4.5 w-4.5 text-emerald-400" />
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
              Executive Align Check
            </h3>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="bg-zinc-900/30 border border-zinc-900 p-4 rounded-xl space-y-2">
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">
                Role Target parameters
              </span>

              <p className="text-xs text-zinc-300 leading-relaxed max-h-[140px] overflow-y-auto pr-1">
                {report.jobDescription ??
                  "No target position description parsed."}
              </p>
            </div>

            <div className="bg-zinc-900/30 border border-zinc-900 p-4 rounded-xl space-y-2">
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">
                Provided Focus Context
              </span>

              <p className="text-xs text-zinc-300 leading-relaxed max-h-[140px] overflow-y-auto pr-1">
                {report.selfDescription ??
                  "No detailed focus context details declared."}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-850 bg-zinc-950 p-6 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-zinc-900">
            <Sparkles className="h-4.5 w-4.5 text-emerald-400" />
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
              Targeted Advice Note
            </h3>
          </div>

          <p className="text-xs text-zinc-400 leading-relaxed">
            Our AI models checked your target parameters against
            the skills on your resume. Complete the customized
            preparation plans under the Roadmap section, and
            practice your answers with the STAR structured
            formats found in the Alignment lists.
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-zinc-850 bg-zinc-950 p-6 space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-zinc-900">
          <Layers className="h-4.5 w-4.5 text-emerald-400" />
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
            Isolate Skill Gaps
          </h3>
        </div>

        <div className="space-y-3">
          {report.skillGaps?.length ? (
            report.skillGaps.map((gap, index) => (
              <div
                key={`${gap.skill}-${index}`}
                className="flex items-center justify-between gap-3 bg-zinc-900/40 border border-zinc-900 p-3.5 rounded-xl"
              >
                <div>
                  <p className="text-xs font-semibold text-white">
                    {gap.skill}
                  </p>

                  <span className="text-[9px] font-mono text-zinc-500">
                    Target Deficit Item
                  </span>
                </div>

                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-semibold tracking-wider font-mono uppercase ${
                    severityStyles[gap.severity]
                  }`}
                >
                  {gap.severity}
                </span>
              </div>
            ))
          ) : (
            <div className="text-center py-8">
              <p className="text-xs text-zinc-500 italic">
                No explicit gap parameters identified.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}