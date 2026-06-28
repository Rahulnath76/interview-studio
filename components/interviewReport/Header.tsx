import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export const Header = ({ id }: { id: string }) => {
  const router = useRouter();

  return (
    <header className="border-b border-zinc-800/60 bg-zinc-950/40 backdrop-blur-md sticky top-0 z-40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <button
          onClick={() => router.push("/interview")}
          className="group flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-white transition-all"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-0.5 transition-transform" />
          Back to Studio Setup
        </button>

        <div className="flex items-center gap-3">
          <span className="text-[10px] px-2 py-0.5 rounded border border-zinc-800 bg-zinc-900/60 font-mono text-zinc-500 hidden sm:inline-block">
            ID: {id.substring(0, 8)}...
          </span>
          <button
            onClick={() => router.push("/dashboard")}
            className="text-xs px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-800 transition-all font-medium"
          >
            Dashboard
          </button>
        </div>
      </div>
    </header>
  );
};
