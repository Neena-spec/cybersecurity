from fastapi import APIRouter

from app.schemas.alert import LegacyAlertAnalysisRequest, LegacyAlertAnalysisResponse
from app.services.alert_analysis import analyze_alert

router = APIRouter()


@router.post("/", response_model=LegacyAlertAnalysisResponse)
async def analyze_threat(request: LegacyAlertAnalysisRequest) -> LegacyAlertAnalysisResponse:
    return analyze_alert(request)
