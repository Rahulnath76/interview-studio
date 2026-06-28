import { AlertCircle } from "lucide-react";

export const ErrorAlert = ({ error }: { error: string }) => {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-rose-500/20 bg-rose-500/5 px-4 py-3 text-xs text-rose-300 animate-fadeIn">
      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-400" />
      <p className="leading-relaxed">{error}</p>
    </div>
  );
};
