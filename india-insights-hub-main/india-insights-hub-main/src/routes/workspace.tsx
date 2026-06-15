import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";
import { AppShell } from "@/components/firmindia/AppShell";
import { PromptBox } from "@/components/firmindia/PromptBox";
import { SampleCards } from "@/components/firmindia/SampleCards";
import { ResultsView } from "@/components/firmindia/ResultsView";
import { Card } from "@/components/ui/card";
import { CheckCircle2, Loader2, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { runGraph, type AgentResult, LOADING_STEPS } from "@/lib/firmindia-mock";
import { pushRecentQuestion } from "@/lib/firmindia-auth";
import { addReport } from "@/lib/bri-store";

const searchSchema = z.object({ q: z.string().optional() });

export const Route = createFileRoute("/workspace")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "AI Workspace · Bharat Resilience Intelligence" },
      { name: "description", content: "Ask the BRI multi-agent system economic resilience, policy, prediction, supply chain, and future scenario questions." },
    ],
  }),
  component: WorkspacePage,
});

function WorkspacePage() {
  const navigate = useNavigate();
  const { q: initialQ } = Route.useSearch();
  const [question, setQuestion] = useState(initialQ ?? "");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AgentResult | null>(null);
  const [submittedQ, setSubmittedQ] = useState("");
  const [stepIdx, setStepIdx] = useState(0);

  useEffect(() => {
    if (initialQ) setQuestion(initialQ);
  }, [initialQ]);

  useEffect(() => {
    if (!loading) { setStepIdx(0); return; }
    const t = setInterval(() => setStepIdx((i) => Math.min(i + 1, LOADING_STEPS.length - 1)), 350);
    return () => clearInterval(t);
  }, [loading]);

  async function submit() {
    if (!question.trim()) {
      toast.error("Please enter a question");
      return;
    }
    setLoading(true);
    setSubmittedQ(question);
    setStepIdx(0);
    try {
      const r = await runGraph(question);
      setResult(r);
      await addReport(question, r);
      pushRecentQuestion(question);
      // Clear the URL param after first submit so refresh doesn't repeat
      navigate({ to: "/workspace", search: {}, replace: true });
      setTimeout(() => {
        document.getElementById("results")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AppShell title="AI Workspace">
      <section className="rounded-2xl border border-border/60 bg-card p-5">
        <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Workspace</p>
        <h2 className="mt-1 text-2xl font-bold">AI Intelligence Workspace</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Ask anything — your question is routed across Research, Prediction, Policy, Supply Chain, and Gemini RAG agents.
        </p>
      </section>

      <section id="prompt" className="space-y-3">
        <PromptBox value={question} onChange={setQuestion} onSubmit={submit} loading={loading} />
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Try a sample query</h2>
        <SampleCards onPick={(q) => setQuestion(q)} />
      </section>

      {loading && (
        <Card className="p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-primary/10">
              <Sparkles className="h-4 w-4 animate-pulse text-primary" />
            </div>
            <div>
              <p className="text-sm font-semibold">Multi-agent orchestration in progress</p>
              <p className="text-xs text-muted-foreground">Routing your question through specialised agents…</p>
            </div>
          </div>
          <ol className="space-y-2">
            {LOADING_STEPS.map((s, i) => {
              const done = i < stepIdx;
              const active = i === stepIdx;
              return (
                <li
                  key={s}
                  className={`flex items-center gap-3 rounded-lg border px-3 py-2 text-sm transition ${
                    active
                      ? "border-primary/40 bg-primary/5"
                      : done
                      ? "border-emerald-500/30 bg-emerald-500/5 text-muted-foreground"
                      : "border-border/50 bg-muted/30 text-muted-foreground/70"
                  }`}
                >
                  {done ? <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    : active ? <Loader2 className="h-4 w-4 animate-spin text-primary" />
                    : <span className="h-2 w-2 rounded-full bg-muted-foreground/40" />}
                  <span className={active ? "font-medium text-foreground" : ""}>{s}</span>
                </li>
              );
            })}
          </ol>
        </Card>
      )}

      {result && !loading && (
        <section id="results">
          <ResultsView result={result} question={submittedQ} />
        </section>
      )}
    </AppShell>
  );
}
