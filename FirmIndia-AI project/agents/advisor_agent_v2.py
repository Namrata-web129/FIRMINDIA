class AdvisorAgentV2:

    def create_summary(
        self,
        result
    ):

        category = result.get(
            "category",
            "UNKNOWN"
        )

        # ------------------
        # RESEARCH
        # ------------------

        if category == "RESEARCH":

            sources = "\n".join(
                result.get(
                    "sources",
                    []
                )
            )

            return f"""
==========================================
AI RESEARCH REPORT
==========================================

Question:
{result.get('question', '')}

Answer:
{result.get('answer', '')}

Sources:

{sources}

==========================================
"""

        # ------------------
        # PREDICTION
        # ------------------

        elif category == "PREDICTION":

            prediction = result[
                "prediction"
            ]

            return f"""
==========================================
AI PREDICTION REPORT
==========================================

State:
{prediction['state']}

Predicted Resilience:
{prediction['predicted_resilience']}

Risk Level:
{prediction['risk_level']}

==========================================
"""

        # ------------------
        # POLICY
        # ------------------

        elif category == "POLICY":

            policy = result[
                "policy"
            ]

            prediction = result[
                "prediction"
            ]

            summary = result[
                "state_summary"
            ]

            report = f"""
==========================================
AI POLICY REPORT
==========================================

State:
{result['state']}

Predicted Resilience:
{prediction['predicted_resilience']}

Risk Level:
{prediction['risk_level']}

Average Resilience:
{summary['avg_resilience']}

Average Unemployment:
{summary['avg_unemployment']}

Loan Support:
{summary['loan_support']}

Policy Risk Level:
{policy['risk_level']}

Priority:
{policy['priority']}

------------------------------------------
RECOMMENDATIONS
------------------------------------------
"""

            for rec in policy[
                "recommendations"
            ]:

                report += (
                    f"\n- {rec}"
                )

            report += """

==========================================
"""

            return report

        # ------------------
        # FUTURE
        # ------------------

        elif category == "FUTURE":

            simulation = result[
                "simulation"
            ]

            covid_exposure = simulation.get(
                "avg_covid_exposure",
                "N/A"
            )

            return f"""
==========================================
FUTURE SCENARIO REPORT
==========================================

Country:
{simulation['country']}

Import Reduction:
{simulation['reduction_percent']}%

Estimated Import Loss:
{simulation['estimated_import_loss']}

COVID Exposure:
{covid_exposure}

Risk Level:
{simulation['risk_level']}

------------------------------------------
POLICY IMPLICATION
------------------------------------------

India should diversify sourcing
partners and develop alternative
supply chains to reduce future
trade disruption risks.

==========================================
"""

        # ------------------
        # PRESENT
        # ------------------

        elif category == "PRESENT":

            answer = result[
                "answer"
            ]

            return f"""
==========================================
SUPPLY CHAIN RISK REPORT
==========================================

Analysis:

{answer}

------------------------------------------
IMPLICATION
------------------------------------------

High exposure countries may create
significant import disruption risks
for India during global shocks.

------------------------------------------
RECOMMENDED ACTION
------------------------------------------

Diversify sourcing partners and
reduce dependency on highly exposed
trade partners.

==========================================
"""

        return str(result)