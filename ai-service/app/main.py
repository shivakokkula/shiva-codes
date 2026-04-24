from fastapi import FastAPI

from app.api.v1.routes_faces import router as faces_router
from app.api.v1.routes_health import router as health_router
from app.core.config import settings
from app.core.logging import configure_logging

configure_logging(settings.log_level)

app = FastAPI(
    title=settings.app_name,
    version="1.0.0",
    description="Face extraction + embedding service for FaceMatch",
)

app.include_router(health_router)
app.include_router(faces_router, prefix="/api/v1")
