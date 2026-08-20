from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .config import APP_NAME, APP_VERSION
from .database import Base, engine
from .routes.tasks import router as tasks_router

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title=APP_NAME,
    version=APP_VERSION,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(
    tasks_router,
    prefix="/api",
)


@app.get("/")
def root():
    return {
        "message": "Task Management API is running",
        "version": APP_VERSION,
    }


@app.get("/health")
def health():
    return {
        "status": "ok",
    }