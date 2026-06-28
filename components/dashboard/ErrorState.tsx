import { AlertTriangle } from "lucide-react";

type ErrorStateProps = {
  error: string;
  onRetry: () => void;
};

const ErrorState = ({
    error,
    onRetry
}: ErrorStateProps) => {
  return (
    <div className="rounded-2xl border border-rose-500/20 bg-rose-500/5 p-8 text-center space-y-2">
      <AlertTriangle className="h-5 w-5 text-rose-400 mx-auto" />
      <p className="text-xs font-medium text-rose-300">{error}</p>
      <button
        onClick={onRetry}
        className="px-3 py-1 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-2xs rounded-lg transition text-zinc-300 mt-2"
      >
        Attempt Reconnect
      </button>
    </div>
  );
};


export { ErrorState };