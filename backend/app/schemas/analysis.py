from pydantic import BaseModel, Field


class AnalysisRequest(BaseModel):
    signal: str = Field(..., min_length=3, description="Raw alert, log, or finding to analyze.")
    source: str = Field(default="manual", description="Source system for the security signal.")


class AnalysisResponse(BaseModel):
    severity: str
    summary: str
    recommended_actions: list[str]
