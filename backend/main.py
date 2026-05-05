from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
import uuid
from datetime import datetime

from inference import load_model, predict

model_state = {}

# ✅ SIMPLE IN-MEMORY DATABASE
history_store = []


@asynccontextmanager
async def lifespan(app: FastAPI):
    print("Loading model...")
    try:
        model_state["model"], model_state["class_names"] = load_model()
        print("✅ Model loaded")
    except Exception as e:
        print("❌ Model load failed:", e)
    yield


app = FastAPI(lifespan=lifespan)


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root():
    return {"message": "DermatoAI API is running 🚀"}


@app.get("/health")
def health():
    return {
        "model_loaded": "model" in model_state,
        "classes": model_state.get("class_names", [])
    }


# ✅ PREDICT + STORE HISTORY
@app.post("/predict")
async def predict_api(file: UploadFile = File(...)):
    if "model" not in model_state:
        raise HTTPException(status_code=500, detail="Model not loaded")

    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Invalid file type")

    image_bytes = await file.read()

    result = predict(
        image_bytes,
        model_state["model"],
        model_state["class_names"]
    )

    # ✅ ADD METADATA FOR HISTORY
    entry = {
        "id": str(uuid.uuid4()),
        "predicted_class": result["predicted_class"],
        "confidence": result["confidence"],
        "top_predictions": result["top_predictions"],
        "timestamp": datetime.utcnow().isoformat()
    }

    history_store.append(entry)

    return entry


# ✅ HISTORY ENDPOINT
@app.get("/history")
def get_history():
    return history_store[::-1]  # latest first
