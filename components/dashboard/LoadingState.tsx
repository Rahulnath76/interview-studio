export default function LoadingState() {
  return (
    <div className="rounded-2xl border border-zinc-900 bg-zinc-950/40 p-16 text-center text-zinc-400 text-xs font-mono tracking-wide">
      <div className="h-5 w-5 border-2 border-emerald-400 border-t-transparent animate-spin rounded-full mx-auto mb-3" />
      SYNCHRONIZING REPOSITORY PLANS FROM CLOUD...
    </div>
  );
}