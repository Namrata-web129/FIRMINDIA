import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  BrainCircuit,
  Database,
  Globe2,
  LineChart,
  Sparkles,
} from "lucide-react";
import logoUrl from "@/assets/resiliindia-logo.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bharat Resilience Intelligence — AI-Powered Economic Resilience Platform" },
      { name: "description", content: "BRI combines Multi-Agent AI, ML Forecasting, RAG Research, Policy Intelligence, and Supply Chain Analytics for India." },
      { property: "og:title", content: "Bharat Resilience Intelligence (BRI)" },
      { property: "og:description", content: "AI-Powered Economic Resilience, Policy Intelligence & Supply Chain Analytics Platform." },
    ],
  }),
  component: Welcome,
});

const PILLARS = [
  { icon: BrainCircuit, label: "Multi-Agent AI" },
  { icon: LineChart, label: "ML Forecasting" },
  { icon: Database, label: "RAG Research" },
  { icon: Globe2, label: "Supply Chain Analytics" },
];

function Welcome() {
  return (
    <main
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-4 py-10 text-white"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.22 0.07 240) 0%, oklch(0.18 0.06 220) 50%, oklch(0.14 0.05 200) 100%)",
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 20%, oklch(0.7 0.18 200 / .35) 0, transparent 45%), radial-gradient(circle at 85% 10%, oklch(0.6 0.2 230 / .3) 0, transparent 45%), radial-gradient(circle at 50% 100%, oklch(0.65 0.18 180 / .25) 0, transparent 50%)",
        }}
      />
      <div className="relative z-10 mx-auto grid w-full max-w-5xl place-items-center text-center">
        <Badge className="mb-6 border-white/20 bg-white/10 text-white hover:bg-white/15">
          <Sparkles className="mr-1 h-3 w-3" /> Multi-Agent AI Platform
        </Badge>

        <div className="mb-6 grid h-24 w-24 place-items-center rounded-2xl bg-white/10 p-2 shadow-2xl shadow-teal-500/30 backdrop-blur">
          <img src={logoUrl} alt="Bharat Resilience Intelligence logo" className="h-full w-full object-contain" width={96} height={96} />
        </div>

        <h1 className="bg-gradient-to-b from-white to-white/70 bg-clip-text text-4xl font-bold tracking-tight text-transparent md:text-6xl">
          Bharat Resilience Intelligence
        </h1>
        <p className="mt-4 max-w-3xl text-base font-medium text-white/90 md:text-xl">
          AI-Powered Economic Resilience,<br className="hidden md:inline" /> Policy Intelligence &amp; Supply Chain Analytics Platform
        </p>
        <p className="mt-4 max-w-2xl text-sm text-white/70 md:text-base leading-relaxed">
          Combining Multi-Agent AI, Machine Learning Forecasting, RAG-Based Research Intelligence,
          Policy Recommendation Systems, and Supply Chain Risk Analytics for data-driven economic decision making.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {PILLARS.map((p) => (
            <span
              key={p.label}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-white/80 backdrop-blur"
            >
              <p.icon className="h-3.5 w-3.5 text-teal-300" /> {p.label}
            </span>
          ))}
        </div>

        <Link to="/auth" className="mt-10">
          <Button size="lg" className="group h-12 gap-2 bg-gradient-to-r from-teal-500 to-blue-600 px-8 text-base font-semibold text-white shadow-xl shadow-teal-500/30 hover:from-teal-400 hover:to-blue-500">
            Get Started
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Button>
        </Link>

        <p className="mt-6 text-xs text-white/40">
          © {new Date().getFullYear()} Bharat Resilience Intelligence (BRI) · Economic Intelligence Platform
        </p>
      </div>
    </main>
  );
}

