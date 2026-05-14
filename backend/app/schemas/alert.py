from pydantic import BaseModel, Field

from app.models.alert import AlertSeverity


class AlertAnalysisRequest(BaseModel):
    alert_text: str = Field(
        ...,
        min_length=10,
        max_length=8000,
        description="Raw cybersecurity alert text to summarize and classify.",
    )


class AlertAnalysisResponse(BaseModel):
    summary: str
    severity: AlertSeverity
    threat_type: str
    recommendation: str


class LegacyAlertAnalysisRequest(BaseModel):
    alert_id: str | None = Field(default=None, max_length=120)
    title: str = Field(..., min_length=3, max_length=200)
    description: str = Field(..., min_length=10, max_length=4000)
    source: str = Field(default="manual", min_length=2, max_length=80)
    asset: str | None = Field(default=None, max_length=160)
    indicators: list[str] = Field(default_factory=list, max_length=50)


class LegacyAlertAnalysisResponse(BaseModel):
    alert_id: str | None
    severity: AlertSeverity
    risk_score: int = Field(..., ge=0, le=100)
    confidence: float = Field(..., ge=0, le=1)
    summary: str
    mapped_tactics: list[str]
    recommended_actions: list[str]
