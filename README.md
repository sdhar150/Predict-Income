# Income Classification ML System

## Overview
Production-grade income classification system using:
- Scikit-learn
- TensorFlow
- FastAPI
- React (Vite)
- Docker & Docker Compose

## Architecture

Frontend (React) → FastAPI Backend → ML Models → Saved Artifacts

## Project Structure

income-ml/
├── backend/
├── frontend/
├── docker-compose.yml
└── README.md

## Development Setup

### Backend

cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt

### Frontend

cd frontend
npm install
npm run dev
