# check_model_features.py

from tools.data_loader import load_model

model = load_model()

print(model.feature_names_in_)