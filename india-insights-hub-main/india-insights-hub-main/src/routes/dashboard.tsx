import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell } from "@/components/firmindia/AppShell";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Activity,
  ArrowRight,
  BrainCircuit,
  Building2,
  CheckCircle2,
  Cpu,
  Database,
  FileSearch,
  FileText,
  Globe2,
  Lightbulb,
  LineChart,
  Send,
  Shield,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { AGENTS, normalizeCountry } from "@/lib/firmindia-mock";
import { useReports } from "@/lib/bri-store";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard · Bharat Resilience Intelligence" },
      { name: "description", content: "Platform overview with KPIs, agent status, and quick query for BRI." },
    ],
  }),
  component: DashboardPage,
});

function DashboardPage() {
  return (
    <AppShell title="Dashboard">
      <Hero />
      <Kpis />
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <QuickQuery />
        <AgentStatusCard />
      </div>
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <RecentReports />
        <SystemHealth />
      </div>
    </AppShell>
  );
}

function Hero() {
  return (
    <section
      className="relative overflow-hidden rounded-2xl border border-border/60 p-6 md:p-10 text-white"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.22 0.07 240) 0%, oklch(0.18 0.06 220) 50%, oklch(0.14 0.05 200) 100%)",
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, oklch(0.7 0.18 200 / .45) 0, transparent 40%), radial-gradient(circle at 80% 0%, oklch(0.6 0.2 230 / .35) 0, transparent 45%)",
        }}
      />
      <div className="relative max-w-4xl">
        <Badge className="mb-3 bg-white/10 text-white border-white/20 hover:bg-white/15">
          <Sparkles className="h-3 w-3 mr-1" /> Multi-Agent AI Platform
        </Badge>
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight">Bharat Resilience Intelligence</h1>
        <p className="mt-3 max-w-3xl text-base md:text-lg text-white/90">
          AI-Powered Economic Resilience, Policy Intelligence &amp; Supply Chain Analytics Platform
        </p>
        <p className="mt-3 max-w-3xl text-sm text-white/70 leading-relaxed">
          Combining Multi-Agent AI, Machine Learning Forecasting, RAG-Based Research Intelligence,
          Policy Recommendation Systems, and Supply Chain Risk Analytics for data-driven economic
          decision making.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/workspace">
            <Button size="lg" className="gap-2 bg-gradient-to-r from-teal-500 to-blue-600 text-white hover:from-teal-400 hover:to-blue-500">
              Launch AI Workspace <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link to="/analytics">
            <Button size="lg" variant="outline" className="gap-2 border-white/30 bg-white/5 text-white hover:bg-white/10 hover:text-white">
              View Analytics
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

function Kpis() {
  const reports = useReports();
  const states = new Set<string>();
  const countries = new Set<string>();
  let sources = 0;
  let recommendations = 0;
  for (const r of reports) {
    const x = r.result;
    if (x.category === "RESEARCH") sources += x.sources?.length || 0;
    if (x.category === "PREDICTION") x.prediction?.state && states.add(x.prediction.state);
    if (x.category === "POLICY") {
      x.state && states.add(x.state);
      recommendations += x.policy?.recommendations?.length || 0;
    }
    if (x.category === "PRESENT") x.top_countries?.forEach((c) => countries.add(normalizeCountry(c.country)));
  }
  const items = [
    { label: "AI Agents", value: `${AGENTS.filter((a) => a.status !== "offline").length}/${AGENTS.length}`, icon: BrainCircuit, tint: "text-blue-600" },
    { label: "Reports Generated", value: reports.length, icon: FileText, tint: "text-emerald-600" },
    { label: "States Analyzed", value: states.size || "—", icon: Building2, tint: "text-violet-600" },
    { label: "Countries Mapped", value: countries.size || "—", icon: Globe2, tint: "text-cyan-600" },
    { label: "Knowledge Sources", value: sources || "—", icon: FileSearch, tint: "text-teal-600" },
    { label: "Recommendations", value: recommendations || "—", icon: Lightbulb, tint: "text-amber-600" },
  ];
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
      {items.map((s) => (
        <Card key={s.label} className="hover-lift relative overflow-hidden border-border/60 p-4">
          <div className="flex items-start justify-between">
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-wide text-muted-foreground">{s.label}</p>
              <p className="mt-1 truncate text-2xl font-bold tracking-tight">{s.value}</p>
            </div>
            <s.icon className={`h-5 w-5 ${s.tint}`} />
          </div>
        </Card>
      ))}
    </div>
  );
}

function QuickQuery() {
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  function go() {
    if (!q.trim()) return;
    navigate({ to: "/workspace", search: { q } });
  }
  const samples = [
    "How can India improve economic resilience?",
    "Predict resilience for Karnataka",
    "What if China exports fall 30%?",
  ];
  return (
    <Card className="p-5">
      <div className="mb-3 flex items-center gap-2">
        <Sparkles className="h-4 w-4 text-primary" />
        <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Quick Query</h2>
      </div>
      <div className="flex gap-2">
        <Input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && go()}
          placeholder="Ask anything — routed to the AI Workspace"
        />
        <Button onClick={go} disabled={!q.trim()} className="gap-1">
          <Send className="h-4 w-4" /> Ask
        </Button>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {samples.map((s) => (
          <button
            key={s}
            onClick={() => navigate({ to: "/workspace", search: { q: s } })}
            className="rounded-full border border-border/60 bg-muted/30 px-3 py-1 text-[11px] text-muted-foreground transition hover:border-primary/40 hover:text-foreground"
          >
            {s}
          </button>
        ))}
      </div>
    </Card>
  );
}

function AgentStatusCard() {
  return (
    <Card className="p-5">
      <div className="mb-3 flex items-center gap-2">
        <Cpu className="h-4 w-4 text-primary" />
        <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Agent Status</h2>
      </div>
      <ul className="space-y-2">
        {AGENTS.map((a) => {
          const tone =
            a.status === "online"
              ? "text-emerald-600 bg-emerald-500/10"
              : a.status === "processing"
              ? "text-amber-600 bg-amber-500/10"
              : "text-red-600 bg-red-500/10";
          return (
            <li key={a.name} className="flex items-center justify-between rounded-md border border-border/60 px-3 py-2 text-sm">
              <span className="flex items-center gap-2"><BrainCircuit className="h-3.5 w-3.5 text-muted-foreground" /> {a.name}</span>
              <Badge variant="outline" className={`text-[10px] border-transparent ${tone}`}>{a.status.toUpperCase()}</Badge>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

function RecentReports() {
  const reports = useReports().slice(0, 5);
  return (
    <Card className="p-5">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4 text-primary" />
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Recent Reports</h2>
        </div>
        <Link to="/reports" className="text-[11px] text-primary hover:underline">View all →</Link>
      </div>
      {reports.length === 0 ? (
        <p className="rounded-lg border border-dashed border-border/60 p-6 text-center text-sm text-muted-foreground">
          No reports yet. Generate one from the AI Workspace.
        </p>
      ) : (
        <ul className="space-y-2">
          {reports.map((r) => (
            <li key={r.id}>
              <Link
                to="/reports"
                className="flex items-center justify-between gap-3 rounded-md border border-border/60 px-3 py-2 text-sm transition hover:border-primary/40 hover:bg-muted/30"
              >
                <span className="min-w-0">
                  <Badge variant="outline" className="mr-2 text-[10px]">{r.result.category}</Badge>
                  <span className="truncate">{r.question}</span>
                </span>
                <span className="shrink-0 text-[10px] text-muted-foreground">
                  {new Date(r.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

function SystemHealth() {
  const checks = [
    { label: "API Gateway", icon: Activity, ok: true },
    { label: "RAG Index", icon: Database, ok: true },
    { label: "ML Models", icon: LineChart, ok: true },
    { label: "Trade Dataset", icon: TrendingUp, ok: true },
    { label: "Security Layer", icon: Shield, ok: true },
  ];
  return (
    <Card className="p-5">
      <div className="mb-3 flex items-center gap-2">
        <Activity className="h-4 w-4 text-emerald-600" />
        <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">System Health</h2>
      </div>
      <ul className="space-y-2">
        {checks.map((c) => (
          <li key={c.label} className="flex items-center justify-between rounded-md border border-border/60 px-3 py-2 text-sm">
            <span className="flex items-center gap-2"><c.icon className="h-3.5 w-3.5 text-muted-foreground" /> {c.label}</span>
            <span className="flex items-center gap-1 text-[11px] text-emerald-600">
              <CheckCircle2 className="h-3.5 w-3.5" /> Operational
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
