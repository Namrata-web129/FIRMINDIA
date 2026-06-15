from tools.faiss_index import FAISSIndex


class RAGPipeline:

    def __init__(self):

        self.faiss_db = FAISSIndex()

        self.faiss_db.load_documents()

        self.faiss_db.build_index()

    def retrieve(
        self,
        question,
        top_k=3
    ):

        docs = self.faiss_db.search(
            question,
            top_k
        )

        context = ""

        sources = []

        for doc in docs:

            context += (
                doc["content"]
                + "\n\n"
            )

            sources.append(
                doc["source"]
            )

        return {

            "question":
            question,

            "context":
            context,

            "sources":
            sources
        }