import { Card } from "@/components/ui/card";
import { Building2, FileSearch, Globe, Lightbulb, MessagesSquare } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { AgentResult } from "@/lib/firmindia-mock";

interface Props {
  result?: AgentResult | null;
  totalQueries: number;
}

interface Stat { label: string; value: string; delta: string; icon: LucideIcon; tint: string }

function buildStats(result?: AgentResult | null, totalQueries = 0): Stat[] {
  const loading = "Loading...";
  const statesAnalyzed =
    !result ? loading
    : result.category === "POLICY" ? result.state
    : result.category === "PREDICTION" ? result.prediction.state
    : "—";

  const docs =
    !result ? loading
    : result.category === "RESEARCH" ? String(result.sources.length)
    : "—";

  const supplyRecords =
    !result ? loading
    : result.category === "PRESENT" ? String(result.top_countries.length + result.top_products.length)
    : "—";

  const recs =
    !result ? loading
    : result.category === "POLICY" ? String(result.policy.recommendations.length)
    : "—";

  return [
    { label: "States Analyzed", value: statesAnalyzed, delta: result ? "From latest report" : "Awaiting backend", icon: Building2, tint: "from-blue-500/15 to-blue-500/0 text-blue-600" },
    { label: "Research Sources", value: docs, delta: result ? `Category: ${result.category}` : "Awaiting backend", icon: FileSearch, tint: "from-cyan-500/15 to-cyan-500/0 text-cyan-600" },
    { label: "Supply Records", value: supplyRecords, delta: result ? "Live from agent" : "Awaiting backend", icon: Globe, tint: "from-emerald-500/15 to-emerald-500/0 text-emerald-600" },
    { label: "Recommendations", value: recs, delta: result ? "Policy agent output" : "Awaiting backend", icon: Lightbulb, tint: "from-amber-500/15 to-amber-500/0 text-amber-600" },
    { label: "Questions Processed", value: String(totalQueries), delta: "Session total", icon: MessagesSquare, tint: "from-violet-500/15 to-violet-500/0 text-violet-600" },
  ];
}

export function StatCards({ result, totalQueries }: Props) {
  const stats = buildStats(result, totalQueries);
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
      {stats.map((s) => (
        <Card key={s.label} className="hover-lift relative overflow-hidden border-border/60 p-4">
          <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${s.tint}`} />
          <div className="relative flex items-start justify-between">
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-wide text-muted-foreground">{s.label}</p>
              <p className="mt-1 truncate text-2xl font-bold tracking-tight text-foreground">{s.value}</p>
              <p className="mt-1 text-[11px] text-muted-foreground">{s.delta}</p>
            </div>
            <div className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-background/70 ${s.tint.split(" ").slice(-1)}`}>
              <s.icon className="h-4 w-4" />
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
