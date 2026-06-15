import { createFileRoute } from "@tanstack/react-router";
import { useMemo } from "react";
import { AppShell } from "@/components/firmindia/AppShell";
import { Card } from "@/components/ui/card";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useReports } from "@/lib/bri-store";
import { normalizeCountry } from "@/lib/firmindia-mock";

export const Route = createFileRoute("/analytics")({
  head: () => ({
    meta: [
      { title: "Analytics · Bharat Resilience Intelligence" },
      { name: "description", content: "Interactive visualizations: resilience distribution, risk distribution, exposure heatmap, and prediction trends." },
    ],
  }),
  component: AnalyticsPage,
});

const COLORS = ["hsl(217 91% 60%)", "hsl(190 85% 50%)", "hsl(160 70% 45%)", "hsl(38 90% 55%)", "hsl(0 75% 60%)", "hsl(280 70% 60%)"];

const FALLBACK_STATES = [
  { state: "Karnataka", score: 72 },
  { state: "Maharashtra", score: 68 },
  { state: "Tamil Nadu", score: 65 },
  { state: "Gujarat", score: 70 },
  { state: "Kerala", score: 61 },
  { state: "Delhi", score: 58 },
];

const FALLBACK_COUNTRIES = [
  { country: "China", exposure: 87 },
  { country: "United States", exposure: 64 },
  { country: "United Arab Emirates", exposure: 58 },
  { country: "Germany", exposure: 49 },
  { country: "Japan", exposure: 42 },
  { country: "South Korea", exposure: 38 },
];

const FALLBACK_PRODUCTS = [
  { name: "8517 Electronics", exposure: 92 },
  { name: "3004 Pharma APIs", exposure: 81 },
  { name: "8541 Semiconductors", exposure: 78 },
  { name: "2710 Petroleum", exposure: 65 },
  { name: "7208 Steel", exposure: 54 },
];

function AnalyticsPage() {
  const reports = useReports();

  const stateData = useMemo(() => {
    const map = new Map<string, number>();
    reports.forEach((r) => {
      const x = r.result;
      if (x.category === "PREDICTION") x.prediction?.state && map.set(x.prediction.state, Math.round(x.prediction.predicted_resilience * 100));
      if (x.category === "POLICY") x.state && x.prediction?.predicted_resilience && map.set(x.state, Math.round(x.prediction.predicted_resilience * 100));
    });
    if (map.size === 0) return FALLBACK_STATES;
    return Array.from(map.entries()).map(([state, score]) => ({ state, score }));
  }, [reports]);

  const countryData = useMemo(() => {
    const map = new Map<string, number>();
    reports.forEach((r) => {
      if (r.result.category === "PRESENT") {
        r.result.top_countries?.forEach((c) => {
          const k = normalizeCountry(c.country);
          map.set(k, Math.max(map.get(k) ?? 0, Math.round(c.exposure * 100)));
        });
      }
    });
    if (map.size === 0) return FALLBACK_COUNTRIES;
    return Array.from(map.entries()).map(([country, exposure]) => ({ country, exposure }));
  }, [reports]);

  const productData = useMemo(() => {
    const map = new Map<string, number>();
    reports.forEach((r) => {
      if (r.result.category === "PRESENT") {
        r.result.top_products?.forEach((p) => {
          map.set(p.hs_code, Math.max(map.get(p.hs_code) ?? 0, Math.round(p.exposure * 100)));
        });
      }
    });
    if (map.size === 0) return FALLBACK_PRODUCTS;
    return Array.from(map.entries()).map(([name, exposure]) => ({ name, exposure }));
  }, [reports]);

  const riskDistribution = useMemo(() => {
    let high = 0, med = 0, low = 0;
    stateData.forEach((s) => {
      if (s.score < 50) high++;
      else if (s.score < 70) med++;
      else low++;
    });
    return [
      { name: "High Risk", value: high || 1, color: COLORS[4] },
      { name: "Medium Risk", value: med || 1, color: COLORS[3] },
      { name: "Low Risk", value: low || 1, color: COLORS[2] },
    ];
  }, [stateData]);

  const trendData = useMemo(() => {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"];
    return months.map((m, i) => ({
      month: m,
      resilience: 55 + Math.round(Math.sin(i / 2) * 8 + i * 1.5),
      risk: 70 - Math.round(Math.sin(i / 2) * 6 + i * 1.2),
    }));
  }, []);

  return (
    <AppShell title="Analytics">
      <section className="rounded-2xl border border-border/60 bg-card p-5">
        <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Analytics Dashboard</p>
        <h2 className="mt-1 text-2xl font-bold">Advanced Visualizations</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {reports.length > 0
            ? `Showing ${reports.length} session report${reports.length === 1 ? "" : "s"} blended with reference data.`
            : "Showing reference data. Generate reports in the AI Workspace to populate live analytics."}
        </p>
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        <ChartCard title="State Resilience Distribution">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stateData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="state" tick={{ fontSize: 11 }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="score" radius={[6, 6, 0, 0]}>
                {stateData.map((d, i) => (
                  <Cell key={i} fill={d.score > 70 ? COLORS[2] : d.score > 50 ? COLORS[3] : COLORS[4]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Risk Distribution">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={riskDistribution} dataKey="value" nameKey="name" innerRadius={50} outerRadius={90} paddingAngle={3}>
                {riskDistribution.map((d, i) => <Cell key={i} fill={d.color} />)}
              </Pie>
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Top Risk Countries (Supply Chain Exposure)">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={countryData} layout="vertical" margin={{ left: 20, right: 20 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="hsl(var(--border))" />
              <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} />
              <YAxis type="category" dataKey="country" width={140} tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="exposure" radius={[0, 6, 6, 0]}>
                {countryData.map((d, i) => (
                  <Cell key={i} fill={d.exposure > 70 ? COLORS[4] : d.exposure > 50 ? COLORS[3] : COLORS[0]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Vulnerable Products">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={productData} layout="vertical" margin={{ left: 20, right: 20 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="hsl(var(--border))" />
              <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} />
              <YAxis type="category" dataKey="name" width={160} tick={{ fontSize: 10 }} />
              <Tooltip />
              <Bar dataKey="exposure" radius={[0, 6, 6, 0]}>
                {productData.map((d, i) => (
                  <Cell key={i} fill={d.exposure > 75 ? COLORS[4] : COLORS[1]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <Card className="p-5">
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">Exposure Heatmap</h3>
        <div className="space-y-1.5">
          {countryData.map((c) => {
            const bg = c.exposure > 75 ? "bg-red-500" : c.exposure > 55 ? "bg-amber-500" : c.exposure > 35 ? "bg-yellow-400" : "bg-emerald-500";
            return (
              <div key={c.country} className="grid grid-cols-[180px_1fr_44px] items-center gap-3 text-xs">
                <span className="truncate text-muted-foreground">{c.country}</span>
                <div className="h-5 rounded bg-muted overflow-hidden">
                  <div className={`h-full ${bg} transition-all`} style={{ width: `${c.exposure}%` }} />
                </div>
                <span className="text-right font-semibold">{c.exposure}%</span>
              </div>
            );
          })}
        </div>
      </Card>

      <ChartCard title="Prediction Trends (Resilience vs Risk)" height={320}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="month" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Line type="monotone" dataKey="resilience" stroke={COLORS[2]} strokeWidth={2.5} dot />
            <Line type="monotone" dataKey="risk" stroke={COLORS[4]} strokeWidth={2.5} dot />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>
    </AppShell>
  );
}

function ChartCard({ title, children, height = 280 }: { title: string; children: React.ReactNode; height?: number }) {
  return (
    <Card className="p-5">
      <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">{title}</h3>
      <div style={{ height }}>{children}</div>
    </Card>
  );
}
