"use client";

import { BackgroundGlow } from "@/components/BackgroundGlow";
import { ErrorState } from "@/components/interviewReport/ErrorState";
import { Header } from "@/components/interviewReport/Header";
import { Hero } from "@/components/interviewReport/Hero";
import { LoadingState } from "@/components/interviewReport/LoadingState";
import { OverviewTab } from "@/components/interviewReport/OverViewTab";
import { QuestionsTab } from "@/components/interviewReport/questions/QuestionsTab";
import { ReportTabs } from "@/components/interviewReport/ReportTabs";
import { RoadmapTab } from "@/components/interviewReport/roadmap/RoadmapTab";
import { useInterviewReport } from "@/hooks/useInterviewReport";
import { TabType } from "@/types/interview";
import { useParams } from "next/navigation";
import { useState } from "react";

export default function ReportDetailPage() {
  const params = useParams();
  const id = params?.id as string;

  const [activeTab, setActiveTab] = useState<TabType>("overview");
  const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>(
    {}
  );

  const { report, loading, error } = useInterviewReport(id);

  const matchScore = Math.max(0, Math.min(100, report?.matchScore ?? 0));

  const scoreLabel =
    matchScore >= 85
      ? "Strong Match Profile"
      : matchScore >= 65
      ? "Promising Competency"
      : matchScore >= 45
      ? "Developing Match"
      : "Initial Alignment Profile";

  const behaviorQuestions = report?.behaviorQuestions ?? [];

  const toggleTask = (dayIdx: number, taskIdx: number) => {
    const key = `${dayIdx}-${taskIdx}`;
    setCompletedTasks((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const totalTasks =
    report?.preparationPlan?.reduce(
      (count, day) => count + day.tasks.length,
      0
    ) ?? 0;

  const completedCount = Object.values(completedTasks).filter(Boolean).length;

  const progressPercentage = totalTasks === 0 ? 0 : Math.round((completedCount / totalTasks) * 100);

  if (loading) {
    return <LoadingState />;
  }

  if (error || !report) {
    return <ErrorState />;
  }

  return (
    <main className="relative min-h-screen bg-[#09090b] text-zinc-100 font-sans overflow-x-hidden selection:bg-emerald-500/20 selection:text-emerald-300">
      <BackgroundGlow />

      {/* Header Bar */}
      <Header id={id} />

      {/* Main Container */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
        <Hero matchScore={matchScore} scoreLabel={scoreLabel} />

        <ReportTabs
          activeTab={activeTab}
          onChange={setActiveTab}
        />

        {/* Tab contents wrapper */}
        <div className="min-h-[400px]">
          {/* TAB 1: OVERVIEW & GAPS */}
          {activeTab === "overview" && <OverviewTab report={report} />}

          {/* TAB 2: TECHNICAL QUESTIONS */}
          {activeTab === "technical" && (
            <QuestionsTab
              title="Technical Questions & Diagnostics"
              questions={report.technicalQuestions ?? []}
              variant="emerald"
              emptyMessage="No technical questions found in the report context."
            />
          )}

          {/* TAB 3: BEHAVIORAL QUESTIONS */}
          {activeTab === "behavioral" && (
            <QuestionsTab
              title="Behavioral & Alignment Questions"
              questions={behaviorQuestions}
              variant="amber"
              emptyMessage="No behavioral diagnostics saved to this workspace."
            />
          )}

          {/* TAB 4: ROADMAP SPRINTS */}
          {activeTab === "roadmap" && (
            <RoadmapTab
              preparationPlan={report.preparationPlan ?? []}
              completedTasks={completedTasks}
              progressPercentage={progressPercentage}
              onToggleTask={toggleTask}
            />
          )}
        </div>
      </div>
    </main>
  );
}
