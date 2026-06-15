import { Card } from "@/components/ui/card";
import { ArrowUpRight, Brain, Globe2, LineChart, Shield, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SAMPLE_QUESTIONS } from "@/lib/firmindia-mock";

const meta: { icon: LucideIcon; tag: string; accent: string }[] = [
  { icon: Brain, tag: "Research", accent: "bg-blue-500/10 text-blue-600" },
  { icon: Shield, tag: "Policy", accent: "bg-emerald-500/10 text-emerald-600" },
  { icon: LineChart, tag: "Prediction", accent: "bg-violet-500/10 text-violet-600" },
  { icon: Globe2, tag: "Supply Chain", accent: "bg-cyan-500/10 text-cyan-600" },
  { icon: Sparkles, tag: "Future Scenario", accent: "bg-amber-500/10 text-amber-700" },
];

export function SampleCards({ onPick }: { onPick: (q: string) => void }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      {SAMPLE_QUESTIONS.map((q, i) => {
        const m = meta[i];
        return (
          <button
            key={q}
            onClick={() => onPick(q)}
            className="text-left"
          >
            <Card className="hover-lift group h-full border-border/60 p-4">
              <div className="flex items-center justify-between mb-3">
                <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[10px] font-medium uppercase tracking-wide ${m.accent}`}>
                  <m.icon className="h-3 w-3" /> {m.tag}
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground transition group-hover:text-primary" />
              </div>
              <p className="text-sm font-medium text-foreground leading-snug">{q}</p>
            </Card>
          </button>
        );
      })}
    </div>
  );
}
