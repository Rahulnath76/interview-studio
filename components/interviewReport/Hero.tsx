import { Award, ShieldCheck } from "lucide-react"

export const Hero = ({ matchScore, scoreLabel } : {
    matchScore: number;
    scoreLabel: string;
}) => {
    return (
        <div className="grid gap-6 md:grid-cols-[1fr_auto] items-start border-b border-zinc-900 pb-8">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-3 py-1 text-xs font-semibold text-emerald-400">
              <ShieldCheck className="h-3.5 w-3.5" /> Core Alignment Report
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-none">
              Strategic Evaluation Matrix
            </h1>
            <p className="text-xs text-zinc-400 max-w-2xl leading-relaxed">
              Based on your custom upload. We analyzed your experience parameters against the target position expectations to curate your study companion workspace.
            </p>
          </div>

          {/* Radial/Match Gauge Metric */}
          <div className="bg-zinc-950 border border-zinc-850 p-4 rounded-2xl flex items-center gap-4 min-w-[280px] shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 h-16 w-16 bg-gradient-to-bl from-emerald-500/5 to-transparent rounded-bl-full pointer-events-none" />
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <Award className="h-6 w-6" />
            </div>
            <div className="flex-1 space-y-1">
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-zinc-400 font-medium">Role Compatibility</span>
                <span className="text-2xl font-bold font-mono tracking-tight text-white">{matchScore}%</span>
              </div>
              <div className="h-2 w-full bg-zinc-900 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-1000" 
                  style={{ width: `${matchScore}%` }} 
                />
              </div>
              <div className="flex justify-between items-center text-[10px]">
                <span className="text-emerald-400 font-mono tracking-wide font-medium">{scoreLabel}</span>
              </div>
            </div>
          </div>
        </div>
    )
}