from app.schemas.analysis import AnalysisRequest, AnalysisResponse


def analyze_signal(request: AnalysisRequest) -> AnalysisResponse:
    normalized = request.signal.lower()
    severe_terms = {"ransomware", "exfiltration", "privilege escalation", "credential dump"}
    severity = "high" if any(term in normalized for term in severe_terms) else "medium"

    return AnalysisResponse(
        severity=severity,
        summary=f"Signal from {request.source} queued for AI-assisted cyber risk analysis.",
        recommended_actions=[
            "Correlate with asset inventory and identity events.",
            "Preserve relevant logs for investigation.",
            "Escalate to incident response if business-critical assets are affected.",
        ],
    )
