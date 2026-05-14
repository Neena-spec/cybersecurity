from app.models.alert import AlertSeverity
from app.schemas.alert import LegacyAlertAnalysisRequest, LegacyAlertAnalysisResponse
from app.utils.errors import AppError
from app.utils.scoring import calculate_risk_score, severity_from_score


def analyze_alert(request: LegacyAlertAnalysisRequest) -> LegacyAlertAnalysisResponse:
    content = f"{request.title} {request.description} {' '.join(request.indicators)}"
    if not content.strip():
        raise AppError(
            message="Alert content is required for analysis.",
            code="empty_alert",
        )

    risk_score = calculate_risk_score(content, len(request.indicators))
    severity = severity_from_score(risk_score)

    return LegacyAlertAnalysisResponse(
        alert_id=request.alert_id,
        severity=severity,
        risk_score=risk_score,
        confidence=_confidence_for(request, risk_score),
        summary=_build_summary(request, severity, risk_score),
        mapped_tactics=_map_tactics(content),
        recommended_actions=_recommended_actions(severity),
    )


def _confidence_for(request: LegacyAlertAnalysisRequest, risk_score: int) -> float:
    signal_richness = min(len(request.indicators) * 0.04, 0.2)
    score_confidence = 0.55 if risk_score < 35 else 0.7
    return round(min(0.95, score_confidence + signal_richness), 2)


def _build_summary(
    request: LegacyAlertAnalysisRequest,
    severity: AlertSeverity,
    risk_score: int,
) -> str:
    asset_context = f" affecting {request.asset}" if request.asset else ""
    return (
        f"{severity.value.title()} severity alert from {request.source}{asset_context} "
        f"with risk score {risk_score}."
    )


def _map_tactics(content: str) -> list[str]:
    normalized = content.lower()
    tactics: list[str] = []
    if "credential" in normalized or "brute force" in normalized or "phishing" in normalized:
        tactics.append("Credential Access")
    if "privilege escalation" in normalized:
        tactics.append("Privilege Escalation")
    if "lateral movement" in normalized:
        tactics.append("Lateral Movement")
    if "exfiltration" in normalized:
        tactics.append("Exfiltration")
    return tactics or ["Initial Access"]


def _recommended_actions(severity: AlertSeverity) -> list[str]:
    actions = [
        "Correlate the alert with identity, endpoint, and network telemetry.",
        "Preserve logs and affected asset evidence for investigation.",
    ]
    if severity in {AlertSeverity.HIGH, AlertSeverity.CRITICAL}:
        actions.extend(
            [
                "Escalate to incident response and assign an owner.",
                "Isolate affected assets if active compromise is suspected.",
            ]
        )
    else:
        actions.append("Monitor for repeated indicators or related alerts.")
    return actions
