from agents.prediction_agent import PredictionAgent

print("Loading Prediction Agent...")

agent = PredictionAgent()

print("Agent Loaded Successfully")

result = agent.predict_state_resilience(
    "maharashtra"
)

print("\nPrediction Result\n")

print(result)