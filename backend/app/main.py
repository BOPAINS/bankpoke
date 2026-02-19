from __future__ import annotations

from fastapi import FastAPI

from .db import init_db


app = FastAPI(title="Bankpoke TOSS Alternative MVP API")
DB_PATH = "backend/data/app.db"


@app.on_event("startup")
def on_startup() -> None:
    init_db(DB_PATH)


@app.get("/api/health")
def health() -> dict[str, str]:
    return {"status": "ok"}
