from tools.rag_pipeline import RAGPipeline

rag = RAGPipeline()

result = rag.retrieve(

    "How can India improve economic resilience?"
)

print(result)