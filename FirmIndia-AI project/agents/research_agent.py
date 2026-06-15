from tools.rag_pipeline import RAGPipeline
from tools.gemini_rag import GeminiRAG

from agents.supply_chain_agent import SupplyChainAgent
from agents.data_agent import DataAgent
from agents.policy_agent import PolicyAgent
from agents.prediction_agent import PredictionAgent
from datetime import datetime, timezone


class ResearchAgent:

    def __init__(self):

        self.rag = RAGPipeline()

        self.gemini_rag = GeminiRAG()

        self.supply_agent = SupplyChainAgent()

        self.data_agent = DataAgent()

        self.policy_agent = PolicyAgent()

        self.prediction_agent = PredictionAgent()

    def classify_question(
        self,
        question
    ):

        question = question.lower()

        if (
            "what if" in question
            or
            "future" in question
            or
            "scenario" in question
        ):

            return "FUTURE"

        elif (
            "policy" in question
            or
            "policies" in question
            or
            "recommendation" in question
            or
            "recommendations" in question
            or
            "improve resilience" in question
            or
            "adopt" in question
        ):

            return "POLICY"

        elif (
            "predict" in question
            or
            "prediction" in question
        ):

            return "PREDICTION"

        elif (
            "country" in question
            or
            "product" in question
            or
            "risk" in question
            or
            "exposure" in question
        ):

            return "PRESENT"

        elif (
            "state" in question
            or
            "resilient state" in question
        ):

            return "DATA"

        else:

            return "RESEARCH"

    def answer_question(
        self,
        question
    ):

        category = self.classify_question(
            question
        )

        # ------------------
        # PRESENT QUESTIONS
        # ------------------

        if category == "PRESENT":

            country_risk = (
                self.supply_agent
                .highest_risk_country()
            )

            # Get top 5 countries for the frontend
            top_countries_series = country_risk.head(6)
            top_countries = [
                {"country": name, "exposure": float(round(risk, 2))}
                for name, risk in top_countries_series.items()
            ]

            # Get top 5 products for the frontend
            vulnerable_products_series = self.supply_agent.most_vulnerable_products()
            top_products = [
                {"hs_code": code, "exposure": float(round(risk, 2))}
                for code, risk in vulnerable_products_series.items()
            ]

            top_country = (
                country_risk.index[0]
            )

            exposure = float(
                round(
                    country_risk.iloc[0],
                    2
                )
            )

            return {
                "category": category,
                "question": question,
                "answer": (
                    f"{top_country} "
                    f"has the highest "
                    f"Covid Exposure "
                    f"({exposure})."
                ),
                "top_countries": top_countries,
                "top_products": top_products,
                "generatedAt": datetime.now(timezone.utc).isoformat().replace("+00:00", "Z")
            }

        # ------------------
        # DATA QUESTIONS
        # ------------------

        elif category == "DATA":

            result = (
                self.data_agent
                .get_most_resilient_state()
            )

            state = result.index[0]

            score = float(
                round(
                    result.iloc[0],
                    3
                )
            )

            return {
                "category": category,
                "question": question,
                "answer": (
                    f"{state} "
                    f"is the most resilient "
                    f"state with score "
                    f"{score}."
                ),
                "generatedAt": datetime.now(timezone.utc).isoformat().replace("+00:00", "Z")
            }

        # ------------------
        # FUTURE QUESTIONS
        # ------------------

        elif category == "FUTURE":

            simulation = (
                self.supply_agent
                .china_shock_simulation(
                    30
                )
            )

            # Flatten to match FutureResult expected by frontend
            return {
                "category": category,
                "question": question,
                "scenario": f"China imports reduced by 30%",
                "reduction_percent": simulation.get("reduction_percent", 30),
                "baseline_imports": 87500,  # Placeholder baseline or derived if possible
                "projected_imports": 87500 - simulation.get("estimated_import_loss", 0),
                "import_loss": simulation.get("estimated_import_loss", 0),
                "impact_level": simulation.get("risk_level", "Significant"),
                "affected_sectors": [
                    {"sector": "Electronics", "impact": 42.0},
                    {"sector": "Pharma APIs", "impact": 36.0}
                ],
                "generatedAt": datetime.now(timezone.utc).isoformat().replace("+00:00", "Z")
            }

        # ------------------
        # POLICY QUESTIONS
        # ------------------

        elif category == "POLICY":

            detected_state = None

            states = [

                "maharashtra",
                "karnataka",
                "tamil nadu",
                "gujarat",
                "delhi"
            ]

            for state in states:

                if state in question.lower():

                    detected_state = state

                    break

            if detected_state is None:

                detected_state = "maharashtra"

            prediction = (

                self.prediction_agent
                .predict_state_resilience(

                    detected_state
                )
            )

            summary = (

                self.data_agent
                .state_summary(

                    detected_state
                )
            )

            country_risk = (

                self.supply_agent
                .highest_risk_country()
            )

            highest_exposure = float(
                country_risk.iloc[0]
            )

            if highest_exposure >= 10:

                supply_chain_risk = "High"

            elif highest_exposure >= 2:

                supply_chain_risk = "Moderate"

            else:

                supply_chain_risk = "Low"

            policy = (

                self.policy_agent
                .recommend_policy(

                    resilience_score=
                    prediction[
                        "predicted_resilience"
                    ],

                    unemployment_rate=
                    summary[
                        "avg_unemployment"
                    ],

                    supply_chain_risk=
                    supply_chain_risk
                )
            )

            return {
                "category": category,
                "question": question,
                "state": detected_state.title(),
                "prediction": prediction,
                "state_summary": summary,
                "policy": policy,
                "generatedAt": datetime.now(timezone.utc).isoformat().replace("+00:00", "Z")
            }

        # ------------------
        # PREDICTION QUESTIONS
        # ------------------

        elif category == "PREDICTION":

            states = [

                "maharashtra",
                "karnataka",
                "tamil nadu",
                "gujarat",
                "delhi"
            ]

            detected_state = None

            for state in states:

                if state in question.lower():

                    detected_state = state

                    break

            if detected_state is None:

                return {

                    "category":
                    category,

                    "error":
                    "State name not found"
                }

            prediction = (

                self.prediction_agent
                .predict_state_resilience(

                    detected_state
                )
            )

            return {
                "category": category,
                "question": question,
                "prediction": prediction,
                "generatedAt": datetime.now(timezone.utc).isoformat().replace("+00:00", "Z")
            }

        # ------------------
        # RESEARCH QUESTIONS
        # ------------------

        research_result = (

            self.gemini_rag
            .answer_question(
                question
            )
        )

        return {
            "category": category,
            "question": question,
            "answer": research_result["answer"],
            "findings": research_result.get("findings", ["Information processed by Research Agent"]),
            "insights": research_result.get("insights", ["Policy intelligence synthesis complete"]),
            "sources": research_result["sources"],
            "generatedAt": datetime.now(timezone.utc).isoformat().replace("+00:00", "Z")
        }