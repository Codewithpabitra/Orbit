from fastapi import FastAPI

from app.api.v1.chat import router as chat_router

app = FastAPI(
    title="ORBIT API",
    description="Your Autonomous AI Workforce",
    version="0.1.0",
)

app.include_router(chat_router, prefix="/api/v1")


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