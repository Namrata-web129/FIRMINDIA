class PolicyAgent:

    def recommend_policy(
        self,
        resilience_score,
        unemployment_rate,
        supply_chain_risk
    ):

        recommendations = []

        supply_chain_risk = (
            supply_chain_risk.title()
        )

        # Resilience Risk Classification

        if resilience_score < 0.3:
            risk_level = "High Risk"
            priority = "Urgent"

        elif resilience_score < 0.6:
            risk_level = "Medium Risk"
            priority = "Moderate"

        else:
            risk_level = "Low Risk"
            priority = "Normal"

        # MSME Support

        if resilience_score < 0.3:
            recommendations.append(
                "Increase MSME financial assistance"
            )

        # Employment Support

        if unemployment_rate > 8:
            recommendations.append(
                "Launch employment generation programs"
            )

        # Supply Chain Support

        if supply_chain_risk == "High":
            recommendations.append(
                "Diversify supply chains"
            )

        elif supply_chain_risk == "Moderate":
            recommendations.append(
                "Strengthen supplier diversification"
            )

        # Credit Support

        if resilience_score < 0.5:
            recommendations.append(
                "Expand ECLGS loan support"
            )

        return {

            "risk_level":
            risk_level,

            "priority":
            priority,

            "supply_chain_risk":
            supply_chain_risk,

            "recommendations":
            recommendations
        }