import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.pipeline import Pipeline
import joblib

from .config import TRAIN_FILE, TEST_FILE, RANDOM_STATE, TEST_SIZE, MODEL_DIR


COLUMN_NAMES = [
    "age", "workclass", "fnlwgt", "education", "education_num",
    "marital_status", "occupation", "relationship", "race", "sex",
    "capital_gain", "capital_loss", "hours_per_week",
    "native_country", "income"
]


CATEGORICAL_COLUMNS = [
    "workclass", "education", "marital_status",
    "occupation", "relationship", "race",
    "sex", "native_country"
]

NUMERICAL_COLUMNS = [
    "age", "fnlwgt", "education_num",
    "capital_gain", "capital_loss", "hours_per_week"
]


def load_data():
    df = pd.read_csv(
        TRAIN_FILE,
        header=None,
        names=COLUMN_NAMES,
        na_values="?",
        skipinitialspace=True
    )

    df.dropna(inplace=True)

    X = df.drop("income", axis=1)
    y = df["income"].apply(lambda x: 1 if x.strip() == ">50K" else 0)

    return X, y


def build_preprocessing_pipeline():
    preprocessor = ColumnTransformer(
        transformers=[
            ("num", StandardScaler(), NUMERICAL_COLUMNS),
            ("cat", OneHotEncoder(handle_unknown="ignore"), CATEGORICAL_COLUMNS),
        ]
    )

    return preprocessor


def get_train_test_data():
    X, y = load_data()

    X_train, X_test, y_train, y_test = train_test_split(
        X, y,
        test_size=TEST_SIZE,
        random_state=RANDOM_STATE,
        stratify=y
    )

    return X_train, X_test, y_train, y_test


def save_pipeline(pipeline, filename="preprocessing_pipeline.joblib"):
    MODEL_DIR.mkdir(exist_ok=True)
    joblib.dump(pipeline, MODEL_DIR / filename)


def load_pipeline(filename="preprocessing_pipeline.joblib"):
    return joblib.load(MODEL_DIR / filename)

