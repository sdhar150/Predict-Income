import pandas as pd
import numpy as np

from .dependencies import model_registry


def make_prediction(model_name: str, features: dict):

    model = model_registry.models[model_name]
    pipeline = model_registry.pipeline

    df = pd.DataFrame([features])

    X_processed = pipeline.transform(df)

    if model_name == "neural_network":
        prob = model.predict(X_processed).ravel()[0]
        prediction = int(prob > 0.5)
    else:
        prob = model.predict_proba(X_processed)[0][1]
        prediction = model.predict(X_processed)[0]

    return prediction, float(prob)

