from app.routes.alerts import router as alerts_router
from app.routes.chat import router as chat_router
from app.routes.health import router as health_router

__all__ = ["alerts_router", "chat_router", "health_router"]
