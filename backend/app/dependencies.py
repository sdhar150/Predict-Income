import joblib
import json
from tensorflow.keras.models import load_model

from .config import MODEL_DIR, METRICS_DIR


class ModelRegistry:

    def __init__(self):
        self.pipeline = joblib.load(MODEL_DIR / "preprocessing_pipeline.joblib")

        self.models = {
            "logistic_regression": joblib.load(MODEL_DIR / "logistic_regression.joblib"),
            "random_forest": joblib.load(MODEL_DIR / "random_forest.joblib"),
            "neural_network": load_model(MODEL_DIR / "neural_network.keras"),
        }

        with open(METRICS_DIR / "model_metrics.json") as f:
            self.metrics = json.load(f)


model_registry = ModelRegistry()

