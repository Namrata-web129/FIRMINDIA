from tools.gemini_rag import GeminiRAG

rag = GeminiRAG()

result = rag.answer_question(

    "How can India improve economic resilience?"
)

print(result["answer"])

print()

print("Sources:")

print(result["sources"])