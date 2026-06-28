import { AlertTriangle } from "lucide-react";
import { useRouter } from "next/router";

export const ErrorState = () => {
    const router = useRouter();

  return (
    <div className="min-h-screen bg-[#09090b] flex items-center justify-center px-4 font-sans">
      <div className="max-w-md w-full border border-zinc-800 bg-zinc-950 p-6 rounded-2xl text-center space-y-5 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-rose-500/30" />
        <div className="h-10 w-10 bg-rose-500/10 border border-rose-500/20 rounded-xl flex items-center justify-center mx-auto text-rose-400">
          <AlertTriangle className="h-5 w-5" />
        </div>
        <div className="space-y-2">
          <h3 className="text-base font-bold text-white tracking-tight">
            Intelligence Matrix Missing
          </h3>
          <p className="text-xs text-zinc-400 leading-relaxed">
            We couldn&apos;t retrieve this report. It may have expired, or there
            could be a temporary database disconnect.
          </p>
        </div>
        <div className="pt-2">
          <button
            onClick={() => router.push("/interview")}
            className="w-full py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-zinc-950 hover:opacity-95 text-xs font-semibold rounded-xl transition-all"
          >
            Back to Studio Setup
          </button>
        </div>
      </div>
    </div>
  );
};
