# check_model.py

import joblib

model = joblib.load(
    "resilience_model_final.pkl"
)

print(type(model))