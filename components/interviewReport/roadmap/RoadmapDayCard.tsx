import { CheckCircle2 } from "lucide-react";

import type { PlanDay } from "@/types/interview";

type Props = {
  day: PlanDay;
  dayIndex: number;
  completedTasks: Record<string, boolean>;
  onToggleTask: (
    dayIndex: number,
    taskIndex: number
  ) => void;
};

export function RoadmapDayCard({
  day,
  dayIndex,
  completedTasks,
  onToggleTask,
}: Props) {
  return (
    <div className="rounded-2xl border border-zinc-900 bg-zinc-950/40 backdrop-blur-md p-5 space-y-4 hover:border-zinc-800 transition-colors duration-300">
      <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/10 border border-sky-500/20 text-xs font-mono font-bold text-sky-400">
            0{day.day}
          </span>

          <h4 className="text-xs font-bold text-white uppercase tracking-wider">
            {day.focus}
          </h4>
        </div>
      </div>

      <ul className="space-y-2.5">
        {day.tasks.map((task, taskIndex) => {
          const isDone =
            completedTasks[
              `${dayIndex}-${taskIndex}`
            ];

          return (
            <li
              key={taskIndex}
              onClick={() =>
                onToggleTask(
                  dayIndex,
                  taskIndex
                )
              }
              className={`group flex items-start gap-3 p-2 rounded-lg cursor-pointer transition-all border ${
                isDone
                  ? "bg-emerald-500/[0.02] border-emerald-500/10 text-zinc-500"
                  : "bg-zinc-900/10 hover:bg-zinc-900/30 border-transparent text-zinc-300"
              }`}
            >
              {isDone ? (
                <CheckCircle2 className="h-4.5 w-4.5 text-emerald-400 mt-0.5 shrink-0" />
              ) : (
                <div className="h-4.5 w-4.5 mt-0.5 rounded border border-zinc-700 shrink-0" />
              )}

              <span
                className={`text-xs ${
                  isDone
                    ? "line-through"
                    : ""
                }`}
              >
                {task}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}