from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from pathlib import Path
import random

# Путь до папки frontend (на один уровень выше backend)
FRONTEND_DIR = (Path(__file__).resolve().parent.parent / "frontend").resolve()
assert FRONTEND_DIR.exists(), f"frontend не найден: {FRONTEND_DIR}"

app = FastAPI(title="Lions Rir")

# Раздаём фронт прямо с корня "/"
app.mount("/", StaticFiles(directory=str(FRONTEND_DIR), html=True), name="frontend")

# Пример API
@app.get("/api/promocode")
def promo():
    return {"code": random.choice(["OZON-LION-1001", "WB-LION-1002", "PRIZE-LION-1003"])}