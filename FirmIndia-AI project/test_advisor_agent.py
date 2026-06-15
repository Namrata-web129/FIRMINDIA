from agents.advisor_agent import AdvisorAgent
from agents.supply_chain_agent import SupplyChainAgent

advisor = AdvisorAgent()
supply_agent = SupplyChainAgent()

prediction = {
    "predicted_resilience": 0.703,
    "risk_level": "High Resilience"
}

research = {

    "research_findings": [

        {
            "title":
            "MSME Resilience During COVID-19",

            "finding":
            "Credit support improved MSME survival."
        },

        {
            "title":
            "Supply Chain Disruptions",

            "finding":
            "Diversified supply chains recover faster."
        }
    ],

    "insights": [

        "Low resilience firms benefit from targeted credit support.",

        "Diversification of suppliers can reduce disruption risk."
    ]
}

policy = {

    "risk_level":
    "High Risk",

    "priority":
    "Urgent",

    "supply_chain_risk":
    "High",

    "recommendations": [

        "Increase MSME financial assistance",

        "Launch employment generation programs",

        "Diversify supply chains",

        "Expand ECLGS loan support"
    ]
}

# Real outputs from SupplyChainAgent

supply_chain = supply_agent.country_summary(
    "China"
)

top_countries = (
    supply_agent
    .highest_risk_country()
    .head(3)
)

top_products = (
    supply_agent
    .most_vulnerable_products()
)

china_shock = (
    supply_agent
    .china_shock_simulation()
)

result = advisor.generate_report(

    state="Maharashtra",

    prediction=prediction,

    research=research,

    policy=policy,

    supply_chain=supply_chain,

    top_countries=top_countries,

    top_products=top_products,

    china_shock=china_shock
)

print(result)