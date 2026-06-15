from agents.research_agent import ResearchAgent

agent = ResearchAgent()

print(
    agent.answer_question(
        "What policies should India adopt?"
    )
)

print()

print(
    agent.answer_question(
        "Predict resilience for Karnataka"
    )
)