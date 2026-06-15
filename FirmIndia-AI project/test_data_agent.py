from agents.data_agent import DataAgent

agent = DataAgent()

print("\nTOP RESILIENT STATES\n")
print(
    agent.get_most_resilient_state()
)

print("\nSTATE SUMMARY\n")
print(
    agent.state_summary(
        "maharashtra"
    )
)