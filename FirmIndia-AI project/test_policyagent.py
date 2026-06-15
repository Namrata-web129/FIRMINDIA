from agents.policy_agent import PolicyAgent

agent = PolicyAgent()

result = agent.recommend_policy(
    resilience_score=0.25,
    unemployment_rate=12,
    supply_chain_risk="High"
)

print(result)