from graph import GraphManager

graph = GraphManager()

questions = [

    "How can India improve economic resilience?",

    "What policies should India adopt?",

    "Predict resilience for Karnataka",

    "Which country has highest risk?",

    "What if China exports fall 30%?"
]

for q in questions:

    print("\n")
    print("=" * 60)
    print(q)
    print("=" * 60)

    print(
        graph.run(q)
    )