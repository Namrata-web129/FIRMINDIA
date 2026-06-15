import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { AppShell } from "@/components/firmindia/AppShell";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, FileDown, FileText, Search, Trash2 } from "lucide-react";
import { useReports, removeReport, clearReports, type ReportEntry } from "@/lib/bri-store";
import { ResultsView } from "@/components/firmindia/ResultsView";
import type { Category } from "@/lib/firmindia-mock";
import { toast } from "sonner";

export const Route = createFileRoute("/reports")({
  head: () => ({
    meta: [
      { title: "Reports · Bharat Resilience Intelligence" },
      { name: "description", content: "Search, filter, view and export generated BRI multi-agent reports." },
    ],
  }),
  component: ReportsPage,
});

const CATS: { id: Category | "ALL"; label: string }[] = [
  { id: "ALL", label: "All" },
  { id: "RESEARCH", label: "Research" },
  { id: "PREDICTION", label: "Prediction" },
  { id: "POLICY", label: "Policy" },
  { id: "PRESENT", label: "Supply Chain" },
  { id: "FUTURE", label: "Future" },
];

function downloadFile(filename: string, content: string, mime = "text/plain") {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function buildText(r: ReportEntry): string {
  const lines = [
    "============================================================",
    "  BHARAT RESILIENCE INTELLIGENCE (BRI)",
    "  Multi-Agent Intelligence Report",
    "============================================================",
    `  Question     : ${r.question}`,
    `  Category     : ${r.result.category}`,
    `  Generated    : ${new Date(r.createdAt).toLocaleString()}`,
    "------------------------------------------------------------",
    "  Prepared By  : BRI Multi-Agent System",
    "  Modules      : Research · Prediction · Policy · Supply Chain · Gemini RAG",
    "============================================================",
    "",
    JSON.stringify(r.result, null, 2),
  ];
  return lines.join("\n");
}

function ReportsPage() {
  const reports = useReports();
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState<Category | "ALL">("ALL");
  const [selected, setSelected] = useState<ReportEntry | null>(null);

  const filtered = useMemo(() => {
    return reports.filter((r) => {
      if (cat !== "ALL" && r.result.category !== cat) return false;
      if (search && !r.question.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [reports, search, cat]);

  return (
    <AppShell title="Reports Center">
      <section className="rounded-2xl border border-border/60 bg-card p-5">
        <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Reports Center</p>
        <h2 className="mt-1 text-2xl font-bold">Manage Generated Reports</h2>
        <p className="mt-1 text-sm text-muted-foreground">{reports.length} report{reports.length === 1 ? "" : "s"} stored locally.</p>
      </section>

      <Card className="p-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative max-w-md flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search reports…"
              className="pl-9"
            />
          </div>
          <Tabs value={cat} onValueChange={(v) => setCat(v as Category | "ALL")}>
            <TabsList className="flex-wrap">
              {CATS.map((c) => <TabsTrigger key={c.id} value={c.id} className="text-xs">{c.label}</TabsTrigger>)}
            </TabsList>
          </Tabs>
          {reports.length > 0 && (
            <Button variant="outline" size="sm" onClick={() => { clearReports(); setSelected(null); toast.success("History cleared"); }}>
              <Trash2 className="h-3.5 w-3.5" /> Clear All
            </Button>
          )}
        </div>
      </Card>

      {filtered.length === 0 ? (
        <Card className="border-dashed p-10 text-center text-sm text-muted-foreground">
          No reports match your filters.
        </Card>
      ) : (
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((r) => (
            <Card key={r.id} className="hover-lift flex flex-col gap-3 p-4">
              <div className="flex items-center justify-between">
                <Badge variant="outline" className="text-[10px]">{r.result.category}</Badge>
                <span className="text-[10px] text-muted-foreground">{new Date(r.createdAt).toLocaleString()}</span>
              </div>
              <p className="line-clamp-2 text-sm font-medium">{r.question}</p>
              <div className="mt-auto flex flex-wrap gap-1.5">
                <Button size="sm" variant="outline" onClick={() => setSelected(r)}>View</Button>
                <Button size="sm" variant="outline" onClick={() => downloadFile(`bri-report-${r.id}.txt`, buildText(r))}>
                  <FileText className="h-3.5 w-3.5" /> TXT
                </Button>
                <Button size="sm" variant="outline" onClick={() => window.print()}>
                  <FileDown className="h-3.5 w-3.5" /> PDF
                </Button>
                <Button size="sm" variant="outline" onClick={() => downloadFile(`bri-report-${r.id}.json`, JSON.stringify(r.result, null, 2), "application/json")}>
                  <Download className="h-3.5 w-3.5" /> JSON
                </Button>
                <Button size="sm" variant="ghost" onClick={() => { removeReport(r.id); if (selected?.id === r.id) setSelected(null); }}>
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {selected && (
        <section id="selected-report">
          <ResultsView result={selected.result} question={selected.question} />
        </section>
      )}
    </AppShell>
  );
}
