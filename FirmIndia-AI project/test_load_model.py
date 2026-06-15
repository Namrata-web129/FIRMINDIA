import joblib
import time
print("Loading model...", flush=True)
start = time.time()
model = joblib.load("resilience_model_final.pkl")
print(f"Model loaded in {time.time() - start:.2f}s", flush=True)
