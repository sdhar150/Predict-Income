from pydantic import BaseModel
from typing import Literal


class IncomeFeatures(BaseModel):
    age: int
    workclass: str
    fnlwgt: int
    education: str
    education_num: int
    marital_status: str
    occupation: str
    relationship: str
    race: str
    sex: str
    capital_gain: int
    capital_loss: int
    hours_per_week: int
    native_country: str


class PredictionRequest(BaseModel):
    model_name: Literal[
        "logistic_regression",
        "random_forest",
        "neural_network"
    ]
    features: IncomeFeatures


class PredictionResponse(BaseModel):
    prediction: int
    probability: float
    model_used: str

