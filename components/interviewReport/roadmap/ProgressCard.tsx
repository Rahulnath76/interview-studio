import { Clock } from "lucide-react";

type Props = {
  progressPercentage: number;
};

export function ProgressCard({
  progressPercentage,
}: Props) {
  return (
    <div className="rounded-2xl border border-zinc-900 bg-zinc-950/40 backdrop-blur-md p-6 space-y-5 lg:sticky lg:top-28">
      <div className="flex items-center gap-2 pb-3 border-b border-zinc-900">
        <Clock className="h-4.5 w-4.5 text-sky-400" />
        <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
          Your Progress
        </h3>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-baseline font-mono text-xs">
          <span className="text-zinc-500">
            TASKS COMPLETE
          </span>

          <span className="text-sky-400 font-bold">
            {progressPercentage}%
          </span>
        </div>

        <div className="h-2 w-full bg-zinc-900 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-sky-400 to-emerald-400 rounded-full transition-all duration-300"
            style={{
              width: `${progressPercentage}%`,
            }}
          />
        </div>
      </div>
    </div>
  );
}