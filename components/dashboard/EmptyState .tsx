import { Briefcase } from "lucide-react";

const EmptyState = ({
    onCreate
}: { 
    onCreate: () => void;
}) => {
    return (
        <div className="rounded-2xl border border-dashed border-zinc-800 bg-zinc-950/20 p-12 text-center max-w-xl mx-auto space-y-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-zinc-900 border border-zinc-800 text-zinc-500 mx-auto shadow-md">
                <Briefcase className="h-5 w-5 text-zinc-500" />
              </div>
              <div className="space-y-1.5 max-w-sm mx-auto">
                <h3 className="text-sm font-bold text-zinc-200">
                  No active reports found
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Your personal workspace is empty. Upload your current profile
                  blueprint along with a target description inside the studio
                  block to create structured interview insights.
                </p>
              </div>
              <button
                onClick={onCreate}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-zinc-950 bg-emerald-400 hover:bg-emerald-300 rounded-xl transition shadow-lg shadow-emerald-500/5"
              >
                Create Your First Blueprint
              </button>
            </div>
    );
}

export { EmptyState };