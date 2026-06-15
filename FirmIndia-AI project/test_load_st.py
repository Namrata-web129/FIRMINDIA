from sentence_transformers import SentenceTransformer
import time
print("Loading SentenceTransformer model...", flush=True)
start = time.time()
model = SentenceTransformer("all-MiniLM-L6-v2")
print(f"Model loaded in {time.time() - start:.2f}s", flush=True)
