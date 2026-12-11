from fastapi import FastAPI
from sqlalchemy import text
from sqlalchemy.ext.asyncio import create_async_engine
import os

app = FastAPI(title="AutoMarket USA API", version="0.1.0")
url = os.getenv("DATABASE_URL", "postgresql+psycopg://automarket:automarket_dev_password@localhost:5432/automarket")
engine = create_async_engine(url, pool_pre_ping=True)

@app.get("/")
async def root():
    return {"project": "AutoMarket USA", "status": "running"}

@app.get("/health")
async def health():
    return {"status": "ok"}

@app.get("/health/db")
async def database_health():
    try:
        async with engine.connect() as conn:
            await conn.execute(text("SELECT 1"))
        return {"database": "connected"}
    except Exception as exc:
        return {"database": "unavailable", "detail": str(exc)}
