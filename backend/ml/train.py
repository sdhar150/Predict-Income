import json
import joblib
import numpy as np

from .preprocess import get_train_test_data, build_preprocessing_pipeline, save_pipeline
from .models_config import get_logistic_regression, get_random_forest, get_neural_network
from .evaluate import evaluate_model
from .config import MODEL_DIR, METRICS_DIR


def train_all_models():

    MODEL_DIR.mkdir(exist_ok=True)
    METRICS_DIR.mkdir(exist_ok=True)

    X_train, X_test, y_train, y_test = get_train_test_data()

    # Preprocessing
    preprocessor = build_preprocessing_pipeline()
    X_train_processed = preprocessor.fit_transform(X_train)
    X_test_processed = preprocessor.transform(X_test)

    save_pipeline(preprocessor)

    metrics = {}

    # Logistic Regression
    lr = get_logistic_regression()
    lr.fit(X_train_processed, y_train)
    joblib.dump(lr, MODEL_DIR / "logistic_regression.joblib")

    metrics["logistic_regression"] = evaluate_model(
        lr, X_test_processed, y_test
    )

    # Random Forest
    rf = get_random_forest()
    rf.fit(X_train_processed, y_train)
    joblib.dump(rf, MODEL_DIR / "random_forest.joblib")

    metrics["random_forest"] = evaluate_model(
        rf, X_test_processed, y_test
    )

    # Neural Network
    input_dim = X_train_processed.shape[1]
    nn = get_neural_network(input_dim)

    nn.fit(
        X_train_processed,
        y_train,
        epochs=10,
        batch_size=32,
        verbose=1
    )

    nn.save(MODEL_DIR / "neural_network.keras")

    metrics["neural_network"] = evaluate_model(
        nn, X_test_processed, y_test, is_nn=True
    )

    # Save metrics
    with open(METRICS_DIR / "model_metrics.json", "w") as f:
        json.dump(metrics, f, indent=4)

    print("Training complete. Models and metrics saved.")

