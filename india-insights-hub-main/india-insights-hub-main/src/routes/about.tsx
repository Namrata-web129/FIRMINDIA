import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/firmindia/AppShell";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Database, FileSearch, Globe2, LineChart, Shield, Sparkles } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About · Bharat Resilience Intelligence" },
      { name: "description", content: "About the BRI platform — multi-agent AI architecture for economic resilience, policy intelligence, and supply chain analytics." },
    ],
  }),
  component: AboutPage,
});

const AGENTS = [
  {
    name: "Research Agent",
    icon: FileSearch,
    tint: "text-blue-600 bg-blue-500/10",
    role: "Synthesizes economic literature, government reports, and policy briefings into structured findings and citations using Retrieval-Augmented Generation.",
  },
  {
    name: "Prediction Agent",
    icon: LineChart,
    tint: "text-violet-600 bg-violet-500/10",
    role: "Runs Machine Learning regression and classification models on state-level indicators to forecast resilience scores and risk classes.",
  },
  {
    name: "Policy Agent",
    icon: Shield,
    tint: "text-emerald-600 bg-emerald-500/10",
    role: "Generates contextual, evidence-backed policy recommendations conditioned on the prediction output, state baseline, and risk priority.",
  },
  {
    name: "Supply Chain Agent",
    icon: Globe2,
    tint: "text-cyan-600 bg-cyan-500/10",
    role: "Maps country and product-level exposure from trade datasets to surface concentration risk and vulnerable HS-code categories.",
  },
  {
    name: "Gemini RAG",
    icon: Database,
    tint: "text-amber-600 bg-amber-500/10",
    role: "Orchestration and reasoning layer — embeds the knowledge corpus, routes queries to the right agent, and composes the final report narrative.",
  },
];

function AboutPage() {
  return (
    <AppShell title="About Platform">
      <section
        className="relative overflow-hidden rounded-2xl border border-border/60 p-6 md:p-10 text-white"
        style={{
          background: "linear-gradient(135deg, oklch(0.22 0.07 240) 0%, oklch(0.18 0.06 220) 50%, oklch(0.14 0.05 200) 100%)",
        }}
      >
        <Badge className="mb-3 bg-white/10 text-white border-white/20 hover:bg-white/15">
          <Sparkles className="h-3 w-3 mr-1" /> About the Platform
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
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-bold">Multi-Agent Architecture</h2>
          <p className="text-sm text-muted-foreground">Specialised agents collaborate under a Gemini-powered RAG orchestrator.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {AGENTS.map((a) => (
            <Card key={a.name} className="hover-lift p-5">
              <div className="flex items-center gap-3">
                <span className={`grid h-10 w-10 place-items-center rounded-lg ${a.tint}`}>
                  <a.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold">{a.name}</h3>
                  <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Module</p>
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{a.role}</p>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <Card className="p-6">
          <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            <Shield className="h-4 w-4 text-emerald-600" /> Use Cases
          </h3>
          <ul className="space-y-2 text-sm">
            <li>• Government analytics dashboards for state-level resilience monitoring</li>
            <li>• Policy research and evidence-backed recommendation generation</li>
            <li>• Supply chain risk assessment for critical imports</li>
            <li>• Future scenario simulation for trade-disruption stress tests</li>
            <li>• Academic research and final-year project showcases</li>
          </ul>
        </Card>
      </section>

      <section className="rounded-2xl border border-border/60 bg-card p-5 text-xs text-muted-foreground">
        Bharat Resilience Intelligence © {new Date().getFullYear()} · Built for research, demonstration, and decision support.
      </section>
    </AppShell>
  );
}
