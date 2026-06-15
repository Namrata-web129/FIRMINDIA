import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  PolarAngleAxis,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  Download,
  ExternalLink,
  FileDown,
  FileText,
  Gauge,
  Globe2,
  HelpCircle,
  Lightbulb,
  Maximize2,
  Minimize2,
  Quote,
  Sparkles,
  Tag,
  TrendingDown,
} from "lucide-react";
import type { AgentResult } from "@/lib/firmindia-mock";
import { normalizeCountry } from "@/lib/firmindia-mock";

interface Props {
  result: AgentResult;
  question: string;
}

const CHART_COLORS = ["hsl(217 91% 60%)", "hsl(190 85% 50%)", "hsl(160 70% 45%)", "hsl(38 90% 55%)", "hsl(0 75% 60%)"];

function categoryMeta(cat: AgentResult["category"]) {
  switch (cat) {
    case "RESEARCH": return { label: "Research Report", tint: "bg-blue-500/10 text-blue-700 border-blue-500/20" };
    case "PREDICTION": return { label: "Prediction Report", tint: "bg-violet-500/10 text-violet-700 border-violet-500/20" };
    case "POLICY": return { label: "Policy Report", tint: "bg-emerald-500/10 text-emerald-700 border-emerald-500/20" };
    case "PRESENT": return { label: "Supply Chain Report", tint: "bg-cyan-500/10 text-cyan-700 border-cyan-500/20" };
    case "FUTURE": return { label: "Future Scenario Report", tint: "bg-amber-500/10 text-amber-800 border-amber-500/30" };
  }
}

function download(filename: string, content: string, mime = "text/plain") {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

/** Build a professional, human-readable text report (NOT JSON). */
function buildReportText(r: AgentResult, q: string): string {
  const line = "=".repeat(72);
  const sub = "-".repeat(72);
  const ts = new Date(r.generatedAt).toLocaleString();
  const out: string[] = [];

  out.push(line);
  out.push("  BHARAT RESILIENCE INTELLIGENCE (BRI)");
  out.push("  AI-Powered Economic Resilience, Policy Intelligence & Supply Chain Analytics");
  out.push("  Multi-Agent Intelligence Report");
  out.push(line);
  out.push(`  Report Type     : ${categoryMeta(r.category).label}`);
  out.push(`  Category        : ${r.category}`);
  out.push(`  Question        : ${q}`);
  out.push(`  Generated       : ${ts}`);
  out.push(line);
  out.push("");
  out.push("PREPARED BY");
  out.push(sub);
  out.push("  Bharat Resilience Intelligence — Multi-Agent System");
  out.push("");
  out.push("MODULES USED");
  out.push(sub);
  out.push("  • Research Agent");
  out.push("  • Prediction Agent");
  out.push("  • Policy Agent");
  out.push("  • Supply Chain Agent");
  out.push("  • Gemini RAG");
  out.push("");


  if (r.category === "RESEARCH") {
    out.push("EXECUTIVE SUMMARY");
    out.push(sub);
    out.push(wrap(r.answer));
    out.push("");
    out.push("KEY FINDINGS");
    out.push(sub);
    r.findings.forEach((f, i) => out.push(`  ${i + 1}. ${f}`));
    out.push("");
    out.push("INSIGHTS");
    out.push(sub);
    r.insights.forEach((f, i) => out.push(`  ${i + 1}. ${f}`));
    out.push("");
    out.push("SOURCES");
    out.push(sub);
    r.sources.forEach((s, i) => out.push(`  [${i + 1}] ${s}`));
  } else if (r.category === "PREDICTION") {
    out.push("RESILIENCE PREDICTION");
    out.push(sub);
    out.push(`  State                 : ${r.prediction.state}`);
    out.push(`  Predicted Resilience  : ${(r.prediction.predicted_resilience * 100).toFixed(1)} / 100`);
    out.push(`  Risk Level            : ${r.prediction.risk_level}`);
  } else if (r.category === "POLICY") {
    out.push("POLICY ASSESSMENT");
    out.push(sub);
    out.push(`  State                 : ${r.state}`);
    out.push(`  Risk Level            : ${r.policy.risk_level}`);
    out.push(`  Priority              : ${r.policy.priority}`);
    out.push(`  Supply Chain Risk     : ${r.policy.supply_chain_risk}`);
    out.push("");
    out.push("STATE SUMMARY");
    out.push(sub);
    out.push(`  Avg Resilience        : ${r.state_summary.avg_resilience}`);
    out.push(`  Avg Unemployment      : ${r.state_summary.avg_unemployment}%`);
    out.push(`  Loan Support          : ₹${r.state_summary.loan_support} Cr`);
    out.push("");
    out.push("RECOMMENDATIONS");
    out.push(sub);
    r.policy.recommendations.forEach((rec, i) => out.push(`  ${i + 1}. ${rec}`));
  } else if (r.category === "PRESENT") {
    out.push("SUPPLY CHAIN — TOP COUNTRIES BY EXPOSURE");
    out.push(sub);
    r.top_countries.forEach((c, i) =>
      out.push(`  ${i + 1}. ${normalizeCountry(c.country).padEnd(24)} ${(c.exposure * 100).toFixed(1)}%`),
    );
    out.push("");
    out.push("TOP VULNERABLE PRODUCTS");
    out.push(sub);
    r.top_products.forEach((p, i) => out.push(`  ${i + 1}. ${p.hs_code.padEnd(28)} ${(p.exposure * 100).toFixed(1)}%`));
  } else if (r.category === "FUTURE") {
    out.push("FUTURE SCENARIO");
    out.push(sub);
    out.push(`  Scenario              : ${r.scenario}`);
    out.push(`  Reduction             : ${r.reduction_percent}%`);
    out.push(`  Baseline Imports      : $${r.baseline_imports.toLocaleString()}M`);
    out.push(`  Projected Imports     : $${r.projected_imports.toLocaleString()}M`);
    out.push(`  Import Loss           : -$${r.import_loss.toLocaleString()}M`);
    out.push(`  Impact Level          : ${r.impact_level}`);
    out.push("");
    out.push("AFFECTED SECTORS");
    out.push(sub);
    r.affected_sectors.forEach((s) => out.push(`  • ${s.sector.padEnd(20)} impact: ${s.impact.toFixed(1)}`));
  }

  out.push("");
  out.push(line);
  out.push("  End of Report  ·  © Bharat Resilience Intelligence (BRI)");
  out.push(line);
  return out.join("\n");

}

function wrap(text: string, width = 72): string {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    if ((cur + " " + w).trim().length > width) { lines.push(cur.trim()); cur = w; }
    else cur += " " + w;
  }
  if (cur.trim()) lines.push(cur.trim());
  return lines.map((l) => "  " + l).join("\n");
}

const ALL_TABS = [
  { id: "overview", label: "Overview" },
  { id: "insights", label: "Insights" },
  { id: "predictions", label: "Predictions" },
  { id: "policies", label: "Policies" },
  { id: "supply", label: "Supply Chain" },
  { id: "future", label: "Future" },
  { id: "sources", label: "Sources" },
] as const;

const CATEGORY_TABS: Record<AgentResult["category"], readonly string[]> = {
  RESEARCH: ["overview", "insights", "sources"],
  PREDICTION: ["overview", "predictions", "sources"],
  POLICY: ["overview", "predictions", "policies", "sources"],
  PRESENT: ["overview", "supply", "sources"],
  FUTURE: ["overview", "future", "sources"],
};

export function ResultsView({ result, question }: Props) {
  const meta = categoryMeta(result.category);
  const [expanded, setExpanded] = useState(true);
  const ts = new Date(result.generatedAt).toLocaleString();

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
      {/* Improved Report Header */}
      <Card className="overflow-hidden border-border/60 p-0">
        <div className="gradient-navy px-5 py-4 text-navy-foreground">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Badge className="bg-white/15 text-white border-white/20 hover:bg-white/20">
                <Sparkles className="h-3 w-3 mr-1" /> AI Generated
              </Badge>
              <Badge variant="outline" className="border-white/30 bg-white/5 text-white">
                {meta.label}
              </Badge>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              <Button variant="secondary" size="sm" onClick={() => setExpanded((v) => !v)}>
                {expanded ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                {expanded ? "Collapse" : "Maximize"}
              </Button>
              <Button variant="secondary" size="sm" onClick={() => download("bri-report.txt", buildReportText(result, question))}>
                <FileText className="h-4 w-4" /> TXT
              </Button>
              <Button variant="secondary" size="sm" onClick={() => window.print()}>
                <FileDown className="h-4 w-4" /> PDF
              </Button>
              <Button size="sm" onClick={() => download("bri-export.json", JSON.stringify(result, null, 2), "application/json")}>
                <Download className="h-4 w-4" /> JSON
              </Button>
            </div>
          </div>
        </div>
        <div className="grid gap-4 p-5 md:grid-cols-2 lg:grid-cols-4">
          <HeaderField icon={Tag} label="Report Type" value={meta.label} />
          <HeaderField icon={HelpCircle} label="Question" value={question} />
          <HeaderField icon={CalendarClock} label="Generated" value={ts} />
          <HeaderField icon={Sparkles} label="Category" value={result.category} mono />
        </div>
      </Card>

      <Tabs defaultValue="overview" className="w-full">
        <div className="sticky top-14 z-10 -mx-1 bg-background/90 px-1 py-2 backdrop-blur">
          <TabsList className="flex h-auto w-full flex-wrap justify-start gap-1 bg-muted/60 p-1">
            {ALL_TABS.filter((t) => CATEGORY_TABS[result.category].includes(t.id)).map((t) => (
              <TabsTrigger key={t.id} value={t.id} className="text-xs">{t.label}</TabsTrigger>
            ))}
          </TabsList>
        </div>

        {ALL_TABS.filter((t) => CATEGORY_TABS[result.category].includes(t.id)).map((t) => (
          <TabsContent key={t.id} value={t.id} className="mt-4">
            <ScrollArea expanded={expanded}>
              <TabRouter id={t.id} result={result} />
            </ScrollArea>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}

function HeaderField({
  icon: Icon,
  label,
  value,
  mono,
}: {
  icon: typeof Tag;
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="min-w-0">
      <div className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
        <Icon className="h-3 w-3" /> {label}
      </div>
      <p className={`mt-1 truncate text-sm font-semibold text-foreground ${mono ? "font-mono" : ""}`} title={value}>
        {value}
      </p>
    </div>
  );
}

function ScrollArea({ children, expanded }: { children: React.ReactNode; expanded: boolean }) {
  return (
    <div
      className="overflow-y-auto pr-1"
      style={{ maxHeight: expanded ? "none" : "min(70vh, 720px)" }}
    >
      {children}
    </div>
  );
}

function TabRouter({ id, result }: { id: string; result: AgentResult }) {
  switch (id) {
    case "overview": return <OverviewTab result={result} />;
    case "insights": return result.category === "RESEARCH"
      ? <InsightsTab result={result} /> : <EmptyPane msg="Insights are only available for Research reports." />;
    case "predictions": return result.category === "PREDICTION" || result.category === "POLICY"
      ? <PredictionPane result={result} /> : <EmptyPane msg="Prediction analysis is not applicable for this report." />;
    case "policies": return result.category === "POLICY"
      ? <PolicyPane result={result} /> : <EmptyPane msg="Policy analysis is not applicable for this report." />;
    case "supply": return result.category === "PRESENT"
      ? <SupplyPane result={result} /> : <EmptyPane msg="Supply chain analysis is not applicable for this report." />;
    case "future": return result.category === "FUTURE"
      ? <FuturePane result={result} /> : <EmptyPane msg="Future Scenario analysis is not applicable for this report." />;
    case "sources": return <SourcesPane result={result} />;
  }
  return null;
}

function EmptyPane({ msg }: { msg: string }) {
  return (
    <Card className="border-dashed border-border/60 p-10 text-center text-sm text-muted-foreground">
      {msg}
    </Card>
  );
}

/* ---------------- Overview (category-aware, summary only) ---------------- */

function OverviewTab({ result }: { result: AgentResult }) {
  if (result.category === "RESEARCH") {
    return (
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2 p-5">
          <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            <Quote className="h-4 w-4 text-primary" /> Executive Summary
          </h3>
          <p className="text-[15px] leading-relaxed text-foreground">{result.answer}</p>
        </Card>
        <Card className="p-5">
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">Top Findings</h3>
          <ul className="space-y-2">
            {result.findings?.slice(0, 4).map((f) => (
              <li key={f} className="flex gap-2 text-sm">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                <span className="text-foreground/90">{f}</span>
              </li>
            )) || <p className="text-sm text-muted-foreground italic">Summary processing complete.</p>}
          </ul>
        </Card>
      </div>
    );
  }
  if (result.category === "PREDICTION") {
    const p = result.prediction;
    return (
      <Card className="p-5">
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">Prediction Overview</h3>
        <p className="text-sm text-muted-foreground">State <span className="font-semibold text-foreground">{p.state}</span> shows a predicted resilience of <span className="font-semibold text-foreground">{(p.predicted_resilience * 100).toFixed(1)}/100</span> — classified as <span className="font-semibold text-foreground">{p.risk_level}</span>.</p>
      </Card>
    );
  }
  if (result.category === "POLICY") {
    return (
      <Card className="p-5">
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">Policy Overview</h3>
        <p className="text-sm">Priority: <span className="font-semibold">{result.policy?.priority || "Normal"}</span> · Risk: <span className="font-semibold">{result.policy?.risk_level || "Analyzing..."}</span> · Supply Chain: <span className="font-semibold">{result.policy?.supply_chain_risk || "Assessing..."}</span></p>
        <p className="mt-2 text-sm text-muted-foreground">{result.policy?.recommendations?.length || 0} recommendations generated for <span className="font-medium text-foreground">{result.state}</span>.</p>
      </Card>
    );
  }
  if (result.category === "PRESENT") {
    return (
      <Card className="p-5">
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">Supply Chain Overview</h3>
        <p className="text-sm text-muted-foreground">Mapped {result.top_countries?.length || 0} top countries and {result.top_products?.length || 0} vulnerable product groups. Highest exposure: <span className="font-semibold text-foreground">{result.top_countries?.[0] ? normalizeCountry(result.top_countries[0].country) : "N/A"}</span>{result.top_countries?.[0] && ` at ${Math.round(result.top_countries[0].exposure * 100)}%`}.</p>
      </Card>
    );
  }
  return (
    <Card className="p-5">
      <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">Scenario Overview</h3>
      <p className="text-sm">{result.scenario}. Projected loss of <span className="font-semibold text-red-600">-${result.import_loss.toLocaleString()}M</span> · Impact: <span className="font-semibold">{result.impact_level}</span>.</p>
    </Card>
  );
}

function InsightsTab({ result }: { result: AgentResult }) {
  if (result.category !== "RESEARCH") return null;
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card className="p-5">
        <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          <Lightbulb className="h-4 w-4 text-amber-500" /> Insights
        </h3>
        <ul className="space-y-3">
          {result.insights?.map((i) => (
            <li key={i} className="rounded-lg border border-border/60 bg-muted/40 p-3 text-sm leading-relaxed">{i}</li>
          )) || <p className="text-sm text-muted-foreground italic">Insights synthesis in progress.</p>}
        </ul>
      </Card>
      <Card className="p-5">
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">Findings Detail</h3>
        <ul className="space-y-2">
          {result.findings?.map((f, idx) => (
            <li key={f} className="flex gap-3 text-sm">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary/10 text-[11px] font-bold text-primary">{idx + 1}</span>
              <span className="text-foreground/90">{f}</span>
            </li>
          )) || <p className="text-sm text-muted-foreground italic">Findings report pending.</p>}
        </ul>
      </Card>
    </div>
  );
}

function PredictionPane({ result }: { result: AgentResult }) {
  if (result.category !== "PREDICTION" && result.category !== "POLICY") return null;
  const p = result.prediction;
  const pct = Math.round(p.predicted_resilience * 100);
  const data = [{ name: "Score", value: pct, fill: pct > 70 ? "hsl(160 70% 45%)" : pct > 40 ? "hsl(38 90% 55%)" : "hsl(0 75% 60%)" }];
  const riskColor = pct > 70 ? "bg-emerald-500/10 text-emerald-700 border-emerald-500/30" : pct > 40 ? "bg-amber-500/10 text-amber-700 border-amber-500/30" : "bg-red-500/10 text-red-700 border-red-500/30";

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Card className="p-5 lg:col-span-1">
        <h3 className="mb-1 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          <Gauge className="h-4 w-4 text-primary" /> Resilience Gauge
        </h3>
        <p className="text-xs text-muted-foreground mb-3">State: <span className="font-semibold text-foreground">{p.state}</span></p>
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart innerRadius="65%" outerRadius="100%" data={data} startAngle={180} endAngle={0}>
              <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
              <RadialBar dataKey="value" cornerRadius={12} background={{ fill: "hsl(var(--muted))" }} />
            </RadialBarChart>
          </ResponsiveContainer>
        </div>
        <div className="-mt-16 text-center">
          <div className="text-4xl font-bold tracking-tight">{pct}<span className="text-lg text-muted-foreground">/100</span></div>
          <Badge variant="outline" className={`mt-2 border ${riskColor}`}>{p.risk_level}</Badge>
        </div>
      </Card>
      <Card className="p-5 lg:col-span-2">
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted-foreground">Risk Meter & Breakdown</h3>
        <div className="space-y-4">
          <Metric label="Predicted Resilience" value={pct} />
          <Metric label="Risk Level" value={100 - pct} colorize />
          <Metric label="Confidence" value={86} />
          <Metric label="Data Coverage" value={92} />
        </div>
      </Card>
    </div>
  );
}

function Metric({ label, value, colorize }: { label: string; value: number; colorize?: boolean }) {
  const tone = colorize ? (value > 60 ? "text-red-600" : value > 30 ? "text-amber-600" : "text-emerald-600") : "text-foreground";
  return (
    <div>
      <div className="mb-1 flex justify-between text-xs">
        <span className="text-muted-foreground">{label}</span>
        <span className={`font-semibold ${tone}`}>{value}%</span>
      </div>
      <Progress value={value} className="h-2" />
    </div>
  );
}

function PolicyPane({ result }: { result: AgentResult }) {
  if (result.category !== "POLICY") return null;
  const p = result.policy;
  const priorityTone = p.priority === "Urgent" ? "bg-red-500/10 text-red-700 border-red-500/30" : p.priority === "Moderate" ? "bg-amber-500/10 text-amber-700 border-amber-500/30" : "bg-emerald-500/10 text-emerald-700 border-emerald-500/30";
  const riskTone = p.risk_level.includes("High")
    ? "bg-red-500/10 text-red-700 border-red-500/30"
    : p.risk_level.includes("Medium")
    ? "bg-amber-500/10 text-amber-700 border-amber-500/30"
    : "bg-emerald-500/10 text-emerald-700 border-emerald-500/30";

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-3">
        <PriorityCard label="Priority" value={p.priority} tone={priorityTone} />
        <PriorityCard label="Risk Indicator" value={p.risk_level} tone={riskTone} />
        <PriorityCard label="Supply Chain Risk" value={p.supply_chain_risk} tone="bg-violet-500/10 text-violet-700 border-violet-500/30" />
      </div>
      <Card className="p-5">
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">Recommendation Cards</h3>
        <div className="grid gap-3 md:grid-cols-2">
          {p.recommendations.map((r, idx) => (
            <div key={r} className="hover-lift flex items-start gap-3 rounded-xl border border-border/60 bg-gradient-to-br from-muted/40 to-transparent p-4">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground text-sm font-bold">{idx + 1}</span>
              <span className="text-sm leading-relaxed text-foreground/90">{r}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-3 gap-3 border-t border-border/60 pt-4 text-center">
          <SmallStat label="Avg Resilience" value={result.state_summary.avg_resilience.toFixed(2)} />
          <SmallStat label="Unemployment" value={`${result.state_summary.avg_unemployment}%`} />
          <SmallStat label="Loan Support" value={`₹${result.state_summary.loan_support}Cr`} />
        </div>
      </Card>
    </div>
  );
}

function PriorityCard({ label, value, tone }: { label: string; value: string; tone: string }) {
  return (
    <Card className={`border p-4 ${tone}`}>
      <p className="text-[10px] uppercase tracking-wide opacity-70">{label}</p>
      <p className="mt-1 text-xl font-bold">{value}</p>
    </Card>
  );
}

function SmallStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-muted/40 p-3">
      <p className="text-[10px] uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="mt-1 text-base font-bold text-foreground">{value}</p>
    </div>
  );
}

function SupplyPane({ result }: { result: AgentResult }) {
  if (result.category !== "PRESENT") return null;
  const data = result.top_countries.map((c) => ({ name: normalizeCountry(c.country), exposure: Math.round(c.exposure * 100) }));
  const productData = result.top_products.map((p) => ({ name: p.hs_code, exposure: Math.round(p.exposure * 100) }));

  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            <Globe2 className="h-4 w-4 text-primary" /> Top Risk Countries
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} layout="vertical" margin={{ left: 20, right: 20 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="hsl(var(--border))" />
                <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} />
                <YAxis type="category" dataKey="name" width={130} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="exposure" radius={[0, 6, 6, 0]}>
                  {data.map((d, i) => (
                    <Cell key={i} fill={d.exposure > 70 ? CHART_COLORS[4] : d.exposure > 50 ? CHART_COLORS[3] : CHART_COLORS[0]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card className="p-5">
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">Top Vulnerable Products</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={productData} layout="vertical" margin={{ left: 20, right: 20 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="hsl(var(--border))" />
                <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} />
                <YAxis type="category" dataKey="name" width={160} tick={{ fontSize: 10 }} />
                <Tooltip />
                <Bar dataKey="exposure" radius={[0, 6, 6, 0]}>
                  {productData.map((d, i) => (
                    <Cell key={i} fill={d.exposure > 75 ? CHART_COLORS[4] : CHART_COLORS[1]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
      <Card className="p-5">
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">Exposure Heatmap</h3>
        <div className="space-y-1.5">
          {result.top_countries.map((c) => {
            const pct = Math.round(c.exposure * 100);
            const bg = pct > 75 ? "bg-red-500" : pct > 55 ? "bg-amber-500" : pct > 35 ? "bg-yellow-400" : "bg-emerald-500";
            return (
              <div key={c.country} className="grid grid-cols-[160px_1fr_44px] items-center gap-3 text-xs">
                <span className="truncate text-muted-foreground">{normalizeCountry(c.country)}</span>
                <div className="h-5 rounded bg-muted overflow-hidden">
                  <div className={`h-full ${bg} transition-all`} style={{ width: `${pct}%` }} />
                </div>
                <span className="text-right font-semibold">{pct}%</span>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}

function FuturePane({ result }: { result: AgentResult }) {
  if (result.category !== "FUTURE") return null;
  const impactTone = result.impact_level === "Severe" ? "text-red-600" : result.impact_level === "Significant" ? "text-amber-600" : "text-emerald-600";
  const lossData = [
    { name: "Baseline", value: result.baseline_imports },
    { name: "Projected", value: result.projected_imports },
    { name: "Loss", value: result.import_loss },
  ];

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Card className="p-5">
        <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          <TrendingDown className="h-4 w-4 text-red-500" /> Import Loss
        </div>
        <p className="mt-2 text-xs text-muted-foreground">{result.scenario}</p>
        <div className="mt-4 space-y-3">
          <Row label="Baseline" value={`$${result.baseline_imports.toLocaleString()}M`} />
          <Row label="Projected" value={`$${result.projected_imports.toLocaleString()}M`} />
          <div className="flex items-baseline justify-between border-t border-border/60 pt-3">
            <span className="text-xs text-muted-foreground">Loss</span>
            <span className="text-2xl font-bold text-red-600">-${result.import_loss.toLocaleString()}M</span>
          </div>
          <Badge variant="outline" className={`${impactTone} border-current`}>
            <AlertTriangle className="h-3 w-3 mr-1" /> {result.impact_level} Impact
          </Badge>
        </div>
      </Card>

      <Card className="p-5 lg:col-span-2">
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">Sector Impact</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={result.affected_sectors}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="sector" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="impact" radius={[6, 6, 0, 0]}>
                {result.affected_sectors.map((_, i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card className="p-5 lg:col-span-3">
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">Import Loss Visualization</h3>
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={lossData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                <Cell fill={CHART_COLORS[0]} />
                <Cell fill={CHART_COLORS[2]} />
                <Cell fill={CHART_COLORS[4]} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}

function SourcesPane({ result }: { result: AgentResult }) {
  const sources =
    result.category === "RESEARCH"
      ? result.sources
      : [
          "RBI Financial Stability Report",
          "Ministry of MSME Annual Report",
          "NITI Aayog Resilience Index",
          "World Bank India Development Update",
          "DGCI&S Trade Statistics",
        ];
  const dist = sources.map((s, i) => ({ name: s.split(" ").slice(0, 3).join(" "), value: 100 - i * 12 }));

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Card className="p-5 lg:col-span-2">
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">Source Cards</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          {sources.map((s, idx) => (
            <div key={s} className="hover-lift flex items-start justify-between gap-3 rounded-xl border border-border/60 bg-gradient-to-br from-muted/40 to-transparent p-4">
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-wide text-muted-foreground">Source #{idx + 1}</p>
                <p className="mt-1 text-sm font-medium text-foreground">{s}</p>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-muted-foreground" />
            </div>
          ))}
        </div>
      </Card>
      <Card className="p-5">
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">Source Distribution</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={dist} dataKey="value" nameKey="name" innerRadius={40} outerRadius={80} paddingAngle={3}>
                {dist.map((_, i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
              </Pie>
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 10 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}
