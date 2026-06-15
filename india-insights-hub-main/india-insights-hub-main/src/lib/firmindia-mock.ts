// Mock layer that simulates the Python backend (graph.py -> AdvisorAgentV2).
// Frontend-only stand-in: replicates the category-based response shape so the
// UI can render charts, tabs, and reports without the live Python service.

export type Category = "RESEARCH" | "POLICY" | "PREDICTION" | "PRESENT" | "FUTURE";

export interface BaseResult {
  category: Category;
  question: string;
  generatedAt: string;
}

export interface ResearchResult extends BaseResult {
  category: "RESEARCH";
  answer: string;
  findings: string[];
  insights: string[];
  sources: string[];
}

export interface PredictionResult extends BaseResult {
  category: "PREDICTION";
  prediction: { state: string; predicted_resilience: number; risk_level: string };
}

export interface PolicyResult extends BaseResult {
  category: "POLICY";
  state: string;
  prediction: { state: string; predicted_resilience: number; risk_level: string };
  state_summary: { avg_resilience: number; avg_unemployment: number; loan_support: number };
  policy: { risk_level: string; priority: string; supply_chain_risk: string; recommendations: string[] };
}

export interface PresentResult extends BaseResult {
  category: "PRESENT";
  top_countries: { country: string; exposure: number }[];
  top_products: { hs_code: string; exposure: number }[];
  country?: { country: string; avg_trade_value: number; avg_supply_shock: number; avg_covid_exposure: number };
}

export interface FutureResult extends BaseResult {
  category: "FUTURE";
  scenario: string;
  reduction_percent: number;
  baseline_imports: number;
  projected_imports: number;
  import_loss: number;
  impact_level: string;
  affected_sectors: { sector: string; impact: number }[];
}

export type AgentResult =
  | ResearchResult
  | PredictionResult
  | PolicyResult
  | PresentResult
  | FutureResult;

// Country name normalization (abbreviated trade-data codes -> human friendly)
const COUNTRY_MAP: Record<string, string> = {
  "CHINA P RP": "China",
  "CHINA": "China",
  "U S A": "United States",
  "USA": "United States",
  "U ARAB EMTS": "United Arab Emirates",
  "UAE": "United Arab Emirates",
  "KOREA RP": "South Korea",
  "KOREA DPR RP": "North Korea",
  "VIETNAM SOC REP": "Vietnam",
  "RUSSIA": "Russia",
  "GERMANY": "Germany",
  "JAPAN": "Japan",
  "UK": "United Kingdom",
  "U K": "United Kingdom",
  "SAUDI ARAB": "Saudi Arabia",
  "HONG KONG": "Hong Kong",
  "SINGAPORE": "Singapore",
  "INDONESIA": "Indonesia",
  "MALAYSIA": "Malaysia",
  "THAILAND": "Thailand",
  "AUSTRALIA": "Australia",
  "BRAZIL": "Brazil",
};

export function normalizeCountry(name: string): string {
  if (!name) return name;
  const key = name.trim().toUpperCase();
  if (COUNTRY_MAP[key]) return COUNTRY_MAP[key];
  // Title-case fallback
  return name
    .toLowerCase()
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function classify(q: string): Category {
  const s = q.toLowerCase();
  if (/(what if|simulate|scenario|fall|drop|future|forecast)/.test(s)) return "FUTURE";
  if (/(supply chain|country|import|export|china|usa|uae|risk countr)/.test(s)) return "PRESENT";
  if (/(predict|resilience for|score for|estimate)/.test(s)) return "PREDICTION";
  if (/(policy|recommend|recommendation|adopt|measures)/.test(s)) return "POLICY";
  return "RESEARCH";
}

const states = ["Karnataka", "Maharashtra", "Tamil Nadu", "Gujarat", "Kerala", "Delhi"];

function extractState(q: string): string {
  const found = states.find((s) => q.toLowerCase().includes(s.toLowerCase()));
  return found ?? "Karnataka";
}

function extractReduction(q: string): number {
  const m = q.match(/(\d{1,2})\s*%/);
  return m ? parseInt(m[1], 10) : 20;
}

export async function runGraph(question: string): Promise<AgentResult> {
  console.log("BRI: Fetching from live backend for:", question);
  try {
    const backendUrl = import.meta.env.VITE_API_URL || "http://localhost:8000";
    const response = await fetch(`${backendUrl}/api/generate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ question }),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }

    const result = await response.json();
    
    // Ensure generatedAt is present
    if (!result.generatedAt) {
      result.generatedAt = new Date().toISOString();
    }
    
    return result as AgentResult;
  } catch (error) {
    console.warn("BRI: Failed to fetch from backend, running mock fallback:", error);
    return runMock(question);
  }
}

async function runMock(question: string): Promise<AgentResult> {
  await new Promise((r) => setTimeout(r, 1100));
  const category = classify(question);
  const now = new Date().toISOString();

  if (category === "RESEARCH") {
    return {
      category,
      question,
      generatedAt: now,
      answer:
        "India can strengthen economic resilience through diversified supply chains, targeted MSME credit expansion, employment generation schemes, and investment in domestic manufacturing under PLI and Atmanirbhar Bharat initiatives.",
      findings: [
        "MSME sector contributes ~30% to India's GDP and remains the most vulnerable to external shocks.",
        "Post-COVID, states with higher digital adoption recovered 22% faster on average.",
        "Supply concentration with China exceeds 60% for electronics & APIs — a structural risk.",
        "ECLGS disbursed over ₹3.6 lakh crore supporting ~1.2 cr enterprises.",
      ],
      insights: [
        "Diversification of critical imports is the highest leverage policy lever.",
        "Employment guarantee schemes correlate strongly with rural resilience.",
        "States with proactive credit guarantees show 18% higher resilience scores.",
      ],
      sources: [
        "RBI Financial Stability Report 2024",
        "Ministry of MSME Annual Report",
        "NITI Aayog Resilience Index",
        "World Bank India Development Update",
      ],
    };
  }

  if (category === "PREDICTION") {
    const state = extractState(question);
    const score = 0.4 + Math.random() * 0.45;
    return {
      category,
      question,
      generatedAt: now,
      prediction: {
        state,
        predicted_resilience: Number(score.toFixed(3)),
        risk_level:
          score > 0.7 ? "High Resilience" : score > 0.4 ? "Moderate Resilience" : "Low Resilience",
      },
    };
  }

  if (category === "POLICY") {
    const state = extractState(question);
    const score = 0.35 + Math.random() * 0.4;
    const unemployment = 6 + Math.random() * 5;
    const supplyRisk = score < 0.5 ? "High" : "Moderate";
    const recs: string[] = [];
    if (score < 0.3) recs.push("Increase MSME financial assistance");
    if (unemployment > 8) recs.push("Launch employment generation programs");
    if (supplyRisk === "High") recs.push("Diversify supply chains");
    else recs.push("Strengthen supplier diversification");
    if (score < 0.5) recs.push("Expand ECLGS loan support");
    recs.push("Invest in digital infrastructure for MSMEs");

    return {
      category,
      question,
      generatedAt: now,
      state,
      prediction: {
        state,
        predicted_resilience: Number(score.toFixed(3)),
        risk_level: score > 0.6 ? "Low Risk" : score > 0.3 ? "Medium Risk" : "High Risk",
      },
      state_summary: {
        avg_resilience: Number(score.toFixed(3)),
        avg_unemployment: Number(unemployment.toFixed(2)),
        loan_support: Number((1200 + Math.random() * 3000).toFixed(2)),
      },
      policy: {
        risk_level: score < 0.3 ? "High Risk" : score < 0.6 ? "Medium Risk" : "Low Risk",
        priority: score < 0.3 ? "Urgent" : score < 0.6 ? "Moderate" : "Normal",
        supply_chain_risk: supplyRisk,
        recommendations: recs,
      },
    };
  }

  if (category === "PRESENT") {
    return {
      category,
      question,
      generatedAt: now,
      top_countries: [
        { country: normalizeCountry("CHINA P RP"), exposure: 0.87 },
        { country: normalizeCountry("U S A"), exposure: 0.64 },
        { country: normalizeCountry("U ARAB EMTS"), exposure: 0.58 },
        { country: normalizeCountry("GERMANY"), exposure: 0.49 },
        { country: normalizeCountry("JAPAN"), exposure: 0.42 },
        { country: normalizeCountry("KOREA RP"), exposure: 0.38 },
      ],
      top_products: [
        { hs_code: "8517 (Electronics)", exposure: 0.92 },
        { hs_code: "3004 (Pharma APIs)", exposure: 0.81 },
        { hs_code: "8541 (Semiconductors)", exposure: 0.78 },
        { hs_code: "2710 (Petroleum)", exposure: 0.65 },
        { hs_code: "7208 (Steel)", exposure: 0.54 },
      ],
      country: {
        country: normalizeCountry("CHINA P RP"),
        avg_trade_value: 5230.45,
        avg_supply_shock: 0.72,
        avg_covid_exposure: 0.87,
      },
    };
  }

  // FUTURE
  const reduction = extractReduction(question);
  const baseline = 87500;
  const loss = baseline * (reduction / 100);
  return {
    category: "FUTURE",
    question,
    generatedAt: now,
    scenario: `China imports reduced by ${reduction}%`,
    reduction_percent: reduction,
    baseline_imports: baseline,
    projected_imports: Number((baseline - loss).toFixed(2)),
    import_loss: Number(loss.toFixed(2)),
    impact_level: reduction > 25 ? "Severe" : reduction > 15 ? "Significant" : "Moderate",
    affected_sectors: [
      { sector: "Electronics", impact: reduction * 1.4 },
      { sector: "Pharma APIs", impact: reduction * 1.2 },
      { sector: "Semiconductors", impact: reduction * 1.5 },
      { sector: "Chemicals", impact: reduction * 0.9 },
      { sector: "Textiles", impact: reduction * 0.6 },
    ],
  };
}

export const SAMPLE_QUESTIONS = [
  "How can India improve economic resilience?",
  "What policies should India adopt for Karnataka?",
  "Predict resilience for Karnataka",
  "Which country has highest supply chain risk?",
  "What if China exports fall 30%?",
];

export type AgentStatus = "online" | "processing" | "offline";
export const AGENTS: { name: string; status: AgentStatus }[] = [
  { name: "Research Agent", status: "online" },
  { name: "Prediction Agent", status: "online" },
  { name: "Policy Agent", status: "processing" },
  { name: "Supply Chain Agent", status: "online" },
  { name: "Gemini RAG", status: "online" },
];

export const LOADING_STEPS = [
  "Research Agent analyzing...",
  "Prediction Agent processing...",
  "Policy Agent generating recommendations...",
  "Supply Chain Agent mapping exposure...",
  "Gemini RAG synthesizing insights...",
];
