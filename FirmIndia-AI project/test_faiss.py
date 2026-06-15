from tools.faiss_index import FAISSIndex

faiss_db = FAISSIndex()

faiss_db.load_documents()

faiss_db.build_index()

results = faiss_db.search(

    "How can India improve resilience?"
)

for r in results:

    print("\n")
    print(r["source"])
    print("-" * 50)
    print(r["content"][:200])