from tools.rag_pipeline import RAGPipeline
from tools.gemini_client import ask_gemini


class GeminiRAG:

    def __init__(self):

        self.rag = RAGPipeline()

    def answer_question(
        self,
        question
    ):

        result = self.rag.retrieve(
            question
        )

        context = result[
            "context"
        ]

        prompt = f"""
You are an Economic Resilience Expert.

Answer the question using ONLY the
research context provided below.

Question:
{question}

Research Context:
{context}

Provide:
1. Direct Answer
2. Key Insights
3. Policy Implications

Keep answer professional.
"""

        try:

            answer = ask_gemini(
                prompt
            )

        except Exception as e:

            print(
                f"Gemini Error: {e}"
            )

            answer = f"""
GEMINI CURRENTLY UNAVAILABLE

The answer below is generated directly
from the research knowledge base.

Research Findings:

{context}

Sources:
{', '.join(result['sources'])}
"""

        return {

            "question":
            question,

            "answer":
            answer,

            "sources":
            result["sources"]
        }