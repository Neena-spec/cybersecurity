from fastapi import APIRouter

from app.schemas.alert import AlertAnalysisRequest, AlertAnalysisResponse
from app.services.openai_service import openai_alert_service

router = APIRouter(tags=["alerts"])


@router.post("/analyze-alert", response_model=AlertAnalysisResponse)
async def analyze_security_alert(
    request: AlertAnalysisRequest,
) -> AlertAnalysisResponse:
    return await openai_alert_service.summarize_alert(request.alert_text)
