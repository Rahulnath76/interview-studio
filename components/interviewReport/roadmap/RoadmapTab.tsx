import { RoadmapDayCard } from "./RoadmapDayCard";
import { ProgressCard } from "./ProgressCard";

import type { PlanDay } from "@/types/interview";

type Props = {
  preparationPlan: PlanDay[];
  completedTasks: Record<string, boolean>;
  progressPercentage: number;
  onToggleTask: (dayIndex: number, taskIndex: number) => void;
};

export function RoadmapTab({
  preparationPlan,
  completedTasks,
  progressPercentage,
  onToggleTask,
}: Props) {
  if (!preparationPlan.length) {
    return (
      <div className="rounded-2xl border border-zinc-900 bg-zinc-950/40 backdrop-blur-md p-12 text-center">
        <p className="text-xs text-zinc-400">
          No preparation plan generated for this report.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_320px] items-start">
      <div className="grid gap-6 sm:grid-cols-2">
        {preparationPlan.map((day, dayIndex) => (
          <RoadmapDayCard
            key={day.day}
            day={day}
            dayIndex={dayIndex}
            completedTasks={completedTasks}
            onToggleTask={onToggleTask}
          />
        ))}
      </div>

      <ProgressCard progressPercentage={progressPercentage} />
    </div>
  );
}
