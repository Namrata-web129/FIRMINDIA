class AdvisorAgent:

    def generate_report(
        self,
        state,
        prediction,
        research,
        policy,
        supply_chain=None,
        top_countries=None,
        top_products=None,
        china_shock=None
    ):

        report = f"""
==========================================
ECONOMIC RESILIENCE ASSESSMENT REPORT
==========================================

State: {state}

Predicted Resilience Score:
{prediction['predicted_resilience']}

Risk Level:
{prediction['risk_level']}

------------------------------------------
RESEARCH FINDINGS
------------------------------------------
"""

        for item in research["research_findings"]:
            report += f"\n- {item['finding']}"

        if len(research.get("insights", [])) > 0:

            report += """

------------------------------------------
RESEARCH INSIGHTS
------------------------------------------
"""

            for insight in research["insights"]:
                report += f"\n- {insight}"

        report += f"""

------------------------------------------
POLICY ASSESSMENT
------------------------------------------

Policy Risk Level:
{policy['risk_level']}

Priority:
{policy['priority']}

Supply Chain Risk:
{policy['supply_chain_risk']}
"""

        report += """

------------------------------------------
POLICY RECOMMENDATIONS
------------------------------------------
"""

        for rec in policy["recommendations"]:
            report += f"\n- {rec}"

        if supply_chain:

            report += f"""

------------------------------------------
SUPPLY CHAIN ANALYSIS
------------------------------------------

Country:
{supply_chain['country']}

Average Trade Value:
{supply_chain['avg_trade_value']}

Average Supply Shock:
{supply_chain['avg_supply_shock']}

Average COVID Exposure:
{supply_chain['avg_covid_exposure']}
"""

        if top_countries is not None:

            report += """

------------------------------------------
TOP RISK COUNTRIES
------------------------------------------
"""

            for country, value in top_countries.items():

                report += (
                    f"\n{country}: "
                    f"{round(value, 2)}"
                )

        if top_products is not None:

            report += """

------------------------------------------
TOP VULNERABLE PRODUCTS
------------------------------------------
"""

            for product, value in top_products.items():

                report += (
                    f"\nHS{product}: "
                    f"{round(value, 2)}"
                )

        if china_shock is not None:

            report += f"""

------------------------------------------
CHINA SHOCK SIMULATION
------------------------------------------

Import Reduction:
{china_shock['reduction_percent']}%

Estimated Import Loss:
{china_shock['estimated_import_loss']}

Risk Level:
{china_shock['risk_level']}
"""

        report += """

------------------------------------------
EXECUTIVE SUMMARY
------------------------------------------

China remains one of the most exposed
trade partners in the dataset.

High-risk product categories may require
diversification and resilience planning.

Policy support should focus on MSME
credit access, employment generation,
and supply-chain strengthening.

==========================================
END OF REPORT
==========================================
"""

        return report