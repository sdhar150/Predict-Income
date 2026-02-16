from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .models import PredictionRequest, PredictionResponse
from .predict import make_prediction
from .dependencies import model_registry


app = FastAPI(title="Income Classification API")


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # tighten later
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health_check():
    return {"status": "healthy"}


@app.get("/models")
def list_models():
    return model_registry.metrics


@app.post("/predict", response_model=PredictionResponse)
def predict(request: PredictionRequest):

    prediction, prob = make_prediction(
        request.model_name,
        request.features.dict()
    )

    return PredictionResponse(
        prediction=prediction,
        probability=prob,
        model_used=request.model_name
    )
