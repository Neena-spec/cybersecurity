from fastapi import FastAPI
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware

from app.api.v1.router import api_router
from app.core.config import settings
from app.routes import alerts_router, chat_router, health_router
from app.utils.errors import (
    AppError,
    app_error_handler,
    unhandled_error_handler,
    validation_error_handler,
)

app = FastAPI(
    title=settings.app_name,
    version="0.1.0",
    description="Backend API for CyberShield AI security operations workflows.",
)

app.add_exception_handler(AppError, app_error_handler)
app.add_exception_handler(RequestValidationError, validation_error_handler)
app.add_exception_handler(Exception, unhandled_error_handler)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health_router)
app.include_router(alerts_router)
app.include_router(chat_router)
app.include_router(api_router, prefix=settings.api_v1_prefix)


@app.get("/", tags=["system"])
async def root() -> dict[str, str]:
    return {
        "service": settings.app_name,
        "status": "online",
        "docs": "/docs",
    }
