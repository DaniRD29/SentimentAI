import json
import os
from datetime import datetime, timezone
from pathlib import Path

import numpy as np
import tensorflow as tf
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from tensorflow.keras.preprocessing.sequence import pad_sequences
from tensorflow.keras.preprocessing.text import tokenizer_from_json

from preprocessing import limpiar_texto

BASE_DIR = Path(__file__).resolve().parent
MODEL_DIR = BASE_DIR / "model"

with (MODEL_DIR / "config.json").open(encoding="utf-8") as config_file:
    CONFIG = json.load(config_file)

VOCAB_SIZE = CONFIG["vocab_size"]
MAX_LENGTH = CONFIG["max_length"]
PADDING = CONFIG["padding"]
TRUNCATING = CONFIG["truncating"]
NOMBRES_SENTIMIENTOS = {int(index): nombre for index, nombre in CONFIG["nombres_sentimientos"].items()}
STOP_WORDS = set(CONFIG["stop_words_es"])

TOKENIZER = tokenizer_from_json((MODEL_DIR / "tokenizer.json").read_text(encoding="utf-8"))
MODEL = tf.keras.models.load_model(MODEL_DIR / "modelo_emociones.keras")

DEFAULT_ORIGINS = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:4173",
    "http://127.0.0.1:4173",
]
EXTRA_ORIGINS = [
    origin.strip()
    for origin in os.getenv("CORS_ORIGINS", "").split(",")
    if origin.strip()
]

app = FastAPI(title="SentimentAI API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=DEFAULT_ORIGINS + EXTRA_ORIGINS,
    allow_methods=["*"],
    allow_headers=["*"],
)


class PredictRequest(BaseModel):
    text: str = Field(min_length=1, max_length=500)


class PredictResponse(BaseModel):
    emotion: str
    confidence: float
    probabilities: dict[str, float]
    timestamp: str


@app.get("/health")
def health():
    return {
        "status": "ok",
        "model": "modelo_emociones.keras",
        "vocab_size": VOCAB_SIZE,
        "max_length": MAX_LENGTH,
        "emotions": list(NOMBRES_SENTIMIENTOS.values()),
    }


@app.post("/predict", response_model=PredictResponse)
def predict(payload: PredictRequest):
    texto = payload.text.strip()
    if not texto:
        raise HTTPException(status_code=422, detail="El texto no puede estar vacío.")

    limpio = limpiar_texto(texto, STOP_WORDS)
    if not limpio:
        raise HTTPException(
            status_code=422,
            detail="El texto no contiene palabras analizables.",
        )

    secuencia = TOKENIZER.texts_to_sequences([limpio])
    padded = pad_sequences(
        secuencia,
        maxlen=MAX_LENGTH,
        padding=PADDING,
        truncating=TRUNCATING,
    )

    probabilidades = np.asarray(MODEL.predict(padded, verbose=0)[0], dtype=float).flatten()
    indice = int(np.argmax(probabilidades))

    return PredictResponse(
        emotion=NOMBRES_SENTIMIENTOS[indice],
        confidence=round(float(probabilidades[indice]) * 100, 2),
        probabilities={
            NOMBRES_SENTIMIENTOS[i]: round(float(probabilidad) * 100, 2)
            for i, probabilidad in enumerate(probabilidades)
        },
        timestamp=datetime.now(timezone.utc).isoformat(),
    )


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
