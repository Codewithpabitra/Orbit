from contextlib import asynccontextmanager

from fastapi import FastAPI

from app.api.v1.chat import router as chat_router
from app.api.v1.conversations import router as conversations_router

from app.db.session import init_db


@asynccontextmanager
async def lifespan(app: FastAPI):
    await init_db()
    yield


app = FastAPI(
    title="ORBIT API",
    description="Your Autonomous AI Workforce",
    version="0.1.0",
    lifespan=lifespan,
)

app.include_router(chat_router, prefix="/api/v1")
app.include_router(
    conversations_router,
    prefix="/api/v1",
)


@app.get("/")
async def root():
    return {
        "name": "ORBIT",
        "message": "Your AI workforce is coming online.",
    }


@app.get("/health")
async def health():
    return {
        "status": "healthy",
        "service": "orbit-backend",
    }