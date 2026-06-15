from agents.supply_chain_agent import SupplyChainAgent

agent = SupplyChainAgent()

print("\nCOUNTRY RISK\n")

print(
    agent.highest_risk_country()
)

print("\nCHINA SUMMARY\n")

print(
    agent.country_summary("China")
)

print("\nTOP VULNERABLE PRODUCTS\n")

print(
    agent.most_vulnerable_products()
)

print("\nCHINA SHOCK\n")

print(
    agent.china_shock_simulation()
)