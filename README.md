# AI Sentiment Analyzer

Live demo: [ai-sentiment-analyzer-tau.vercel.app](https://ai-sentiment-analyzer-tau.vercel.app/)

A full-stack NLP app that runs real-time sentiment classification, multi-label emotion detection, and named entity recognition on input text using three Hugging Face Transformer models behind a FastAPI backend.

![AI Sentiment Analyzer screenshot](docs/screenshot.png)

## What It Does

- **Sentiment classification:** Classifies text as positive, negative, or neutral with confidence scores using RoBERTa.
- **Emotion detection:** Scores seven emotions (joy, sadness, anger, fear, surprise, disgust, neutral) using DistilRoBERTa and visualizes the breakdown.
- **Named entity recognition (NER):** Highlights people, organizations, locations, and miscellaneous entities inline with BERT NER.
- **Sample inputs:** Includes quick sample text chips so anyone can test all three models in one click.
- **History and analytics:** Stores previous runs in SQLite and shows sentiment and emotion distributions over time.

## Architecture

```mermaid
graph TB
    Browser["React + Vite Frontend"]
    API["FastAPI Backend"]
    Sentiment["RoBERTa Sentiment"]
    Emotion["DistilRoBERTa Emotion"]
    NER["BERT NER"]
    DB["SQLite (SQLAlchemy)"]

    Browser -->|"POST /analyze"| API
    API --> Sentiment
    API --> Emotion
    API --> NER
    API --> DB
    Browser -->|"GET /history, /stats"| API
```

## Tech Stack

- **Frontend:** React, Vite, Chart.js, Axios
- **Backend:** FastAPI, Hugging Face Transformers, PyTorch, SQLAlchemy, SQLite
- **Deployment:** Docker (backend), Vercel (frontend)

## Running Locally

### Backend

```bash
cd backend
pip install -r requirements.txt
python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The first startup downloads roughly 600 MB of model weights from Hugging Face. Later runs load from cache.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.
