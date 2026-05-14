from fastapi.testclient import TestClient

from app.main import app
from app.models.alert import AlertSeverity
from app.schemas.alert import AlertAnalysisResponse
from app.schemas.chat import ChatResponse, SourceDocument
from app.services.openai_service import openai_alert_service
from app.services.rag_service import rag_service


client = TestClient(app)


def test_health_check() -> None:
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "healthy", "service": "CyberShield AI API"}


def test_analyze_alert(monkeypatch) -> None:
    async def fake_summarize_alert(alert_text: str) -> AlertAnalysisResponse:
        return AlertAnalysisResponse(
            summary="Credential dumping activity detected on an endpoint.",
            severity=AlertSeverity.HIGH,
            threat_type="Credential Access",
            recommendation="Isolate the endpoint and review identity telemetry.",
        )

    monkeypatch.setattr(openai_alert_service, "summarize_alert", fake_summarize_alert)

    response = client.post(
        "/analyze-alert",
        json={
            "alert_text": "EDR alert: credential dump detected with suspicious LSASS access.",
        },
    )

    assert response.status_code == 200
    payload = response.json()
    assert payload == {
        "summary": "Credential dumping activity detected on an endpoint.",
        "severity": "high",
        "threat_type": "Credential Access",
        "recommendation": "Isolate the endpoint and review identity telemetry.",
    }


def test_analyze_alert_validation_error() -> None:
    response = client.post("/analyze-alert", json={"alert_text": "short"})

    assert response.status_code == 422
    assert response.json()["code"] == "validation_error"


def test_chat(monkeypatch) -> None:
    def fake_answer_question(question: str) -> ChatResponse:
        return ChatResponse(
            answer="Use MFA, reset exposed passwords, and revoke active sessions.",
            sources=[
                SourceDocument(
                    source="credential_access.md",
                    preview="Credential access describes attacker attempts to steal usernames.",
                )
            ],
        )

    monkeypatch.setattr(rag_service, "answer_question", fake_answer_question)

    response = client.post("/chat", json={"question": "How do I respond to credential theft?"})

    assert response.status_code == 200
    payload = response.json()
    assert "MFA" in payload["answer"]
    assert payload["sources"][0]["source"] == "credential_access.md"
