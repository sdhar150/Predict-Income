# 🚀 Income Classification ML System

A full-stack machine learning web application that predicts whether an
individual's annual income exceeds **\$50,000** using multiple
classification models.

This project demonstrates end-to-end ML system design including:

-   Data preprocessing pipeline
-   Model training & evaluation
-   REST API development
-   Frontend dashboard design
-   Dockerized deployment
-   Production-level architecture

------------------------------------------------------------------------

## 🧠 Models Implemented

  Model                         Accuracy   ROC-AUC
  ----------------------------- ---------- ---------
  Logistic Regression           \~84.7%    \~0.90
  Random Forest                 \~85.4%    \~0.91
  Neural Network (TensorFlow)   \~85.1%    \~0.91

All models are evaluated using:

-   Accuracy\
-   ROC-AUC (Receiver Operating Characteristic -- Area Under the Curve)\
-   Confusion Matrix\
-   Classification Report

------------------------------------------------------------------------

## 🏗 Architecture Overview

                        ┌────────────────────┐
                        │    React Frontend   │
                        │   (Vite + Dashboard)│
                        └──────────┬─────────┘
                                   │ REST API
                                   ▼
                        ┌────────────────────┐
                        │    FastAPI Backend │
                        │ Model Loader + API │
                        └──────────┬─────────┘
                                   │
                                   ▼
                        ┌────────────────────┐
                        │  ML Models +       │
                        │  Preprocessing     │
                        └────────────────────┘

------------------------------------------------------------------------

## 🛠 Tech Stack

### Backend

-   Python 3.12
-   FastAPI
-   Scikit-learn
-   TensorFlow / Keras
-   Pandas / NumPy
-   Joblib

### Frontend

-   React (Vite)
-   Modern CSS (custom dashboard styling)
-   Animated UI components
-   Interactive tooltips

### DevOps

-   Docker
-   Docker Compose

------------------------------------------------------------------------

## ✨ Features

### 🧮 Machine Learning

-   Pipeline with `ColumnTransformer`
-   OneHotEncoder for categorical variables
-   StandardScaler for numerical features
-   Model serialization (joblib / keras)
-   Multi-model comparison

### 📊 Dashboard UI

-   Structured input form (grouped by logical sections)
-   Human-readable dropdown labels
-   Capital Gain/Loss tooltips
-   Probability visualization bar
-   Confidence level indicator
-   Animated metric bars
-   Best-model badge
-   ROC-AUC explanation tooltip

### ⚙️ Backend API

-   `/health` --- Health check\
-   `/models` --- List models & metrics\
-   `/predict` --- Make predictions

------------------------------------------------------------------------

## 📂 Project Structure

    income-ml/
    │
    ├── backend/
    ├── frontend/
    ├── docker-compose.yml
    ├── .env.example
    ├── README.md
    └── .gitignore

------------------------------------------------------------------------

## 🚀 Running Locally

``` bash
git clone https://github.com/YOUR_USERNAME/income-ml.git
cd income-ml
docker compose up --build
```

Frontend: http://localhost:3000

Backend Docs: http://localhost:8000/docs

------------------------------------------------------------------------

## 📜 License

MIT License

