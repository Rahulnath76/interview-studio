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

const parseJobDescription = (desc?: string) => {
  if (!desc) return { role: "Not specified", skills: [], responsibilities: "" };
  const roleMatch = desc.match(/\[Role:\s*([^\]]+)\]/i);
  const skillsMatch = desc.match(/\[Key Skills:\s*([^\]]+)\]/i);
  const respMatch = desc.match(/\[Responsibilities:\s*([^\]]+)\]/i);

  return {
    role: roleMatch ? roleMatch[1].trim() : "Not specified",
    skills: skillsMatch ? skillsMatch[1].split(",").map(s => s.trim()) : [],
    responsibilities: respMatch ? respMatch[1].trim() : ""
  };
};

const parseBackgroundNotes = (notes?: string) => {
  if (!notes) return [];
  // Split on bullet characters like •, ·, or *
  return notes
    .split(/[•·*]/)
    .map(n => n.trim())
    .filter(Boolean);
};

const getGapDescription = (severity: "low" | "medium" | "high") => {
  switch (severity) {
    case "high":
      return "Critical gap: Target standard exceeds resume profile";
    case "medium":
      return "Moderate gap: Needs basic prep guidelines & reviews";
    case "low":
      return "Minor gap: Slight familiarity calibration recommended";
    default:
      return "Skill alignment indicator";
  }
};

type OverviewTabProps = {
  report: InterviewReport;
};

export const OverviewTab = ({
  report,
}: OverviewTabProps) => {
  return (
    <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] items-start">
      <div className="space-y-6">
        <div className="rounded-2xl border border-zinc-900 bg-zinc-950/40 backdrop-blur-md p-6 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-zinc-900">
            <TrendingUp className="h-4.5 w-4.5 text-emerald-400" />
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
              Role Fit Alignment
            </h3>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {/* Target Job Requirements */}
            <div className="bg-zinc-900/20 border border-zinc-900/60 p-4 rounded-xl space-y-3">
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block border-b border-zinc-900 pb-1.5">
                Target Job Requirements
              </span>

              {report.jobDescription && report.jobDescription.includes("[") ? (
                (() => {
                  const { role, skills, responsibilities } = parseJobDescription(report.jobDescription);
                  return (
                    <div className="space-y-3 text-xs text-zinc-300">
                      <div>
                        <span className="text-[10px] text-zinc-500 block">ROLE</span>
                        <p className="font-semibold text-zinc-100">{role}</p>
                      </div>
                      {skills.length > 0 && (
                        <div>
                          <span className="text-[10px] text-zinc-500 block mb-1">KEY SKILLS</span>
                          <div className="flex flex-wrap gap-1">
                            {skills.map((skill, index) => (
                              <span key={index} className="text-[10px] px-2 py-0.5 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-350 font-medium">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                      {responsibilities && (
                        <div>
                          <span className="text-[10px] text-zinc-500 block">CORE DUTIES</span>
                          <p className="text-zinc-350 leading-relaxed font-sans">{responsibilities}</p>
                        </div>
                      )}
                    </div>
                  );
                })()
              ) : (
                <p className="text-xs text-zinc-300 leading-relaxed max-h-[140px] overflow-y-auto pr-1">
                  {report.jobDescription ?? "No target position description parsed."}
                </p>
              )}
            </div>

            {/* Your Background Notes */}
            <div className="bg-zinc-900/20 border border-zinc-900/60 p-4 rounded-xl space-y-3">
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block border-b border-zinc-900 pb-1.5">
                Your Background Notes
              </span>

              {report.selfDescription && report.selfDescription.includes("•") ? (
                <ul className="space-y-2">
                  {parseBackgroundNotes(report.selfDescription).map((note, i) => (
                    <li key={i} className="text-xs text-zinc-300 leading-relaxed flex items-start gap-2">
                      <span className="text-emerald-400 mt-1 shrink-0">•</span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-zinc-300 leading-relaxed max-h-[140px] overflow-y-auto pr-1">
                  {report.selfDescription ?? "No detailed focus context details declared."}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-900 bg-zinc-950/40 backdrop-blur-md p-6 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-zinc-900">
            <Sparkles className="h-4.5 w-4.5 text-emerald-400" />
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
              Prep Guidelines
            </h3>
          </div>

          <p className="text-xs text-zinc-400 leading-relaxed">
            Our AI checked your target parameters against
            the skills on your resume. Complete the customized
            preparation plans under the Roadmap section, and
            practice your answers with the STAR structured
            formats found in the Alignment lists.
          </p>
        </div>
      </div>

      {/* Key Skill Gaps */}
      <div className="rounded-2xl border border-zinc-900 bg-zinc-950/40 backdrop-blur-md p-6 space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-zinc-900">
          <Layers className="h-4.5 w-4.5 text-emerald-400" />
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
            Key Skill Gaps
          </h3>
        </div>

        <div className="space-y-3">
          {report.skillGaps?.length ? (
            report.skillGaps.map((gap, index) => (
              <div
                key={`${gap.skill}-${index}`}
                className="flex items-center justify-between gap-3 bg-zinc-900/20 border border-zinc-900/60 p-3.5 rounded-xl hover:border-zinc-800 transition-all duration-200"
              >
                <div>
                  <p className="text-xs font-semibold text-white">
                    {gap.skill}
                  </p>

                  <span className="text-[10px] text-zinc-500 font-medium">
                    {getGapDescription(gap.severity)}
                  </span>
                </div>

                <span
                  className={`px-2 py-0.5 rounded-full text-[9px] font-bold tracking-wider uppercase border ${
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
};