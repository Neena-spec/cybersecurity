from openai import APIConnectionError, APIStatusError, APITimeoutError, AsyncOpenAI

from app.core.config import settings
from app.schemas.alert import AlertAnalysisResponse
from app.utils.errors import AppError

SYSTEM_PROMPT = """
You are CyberShield AI, a defensive cybersecurity analyst.
Analyze raw security alert text and return concise JSON with:
summary, severity, threat_type, and recommendation.
Severity must be one of: low, medium, high, critical.
Focus on defensive triage and remediation. Do not provide offensive instructions.
""".strip()


class OpenAIAlertService:
    """Small wrapper around OpenAI so routes stay thin and easy to test."""

    def __init__(self) -> None:
        self.model = settings.openai_model
        self.client = (
            AsyncOpenAI(api_key=settings.openai_api_key)
            if settings.openai_api_key
            else None
        )

    async def summarize_alert(self, alert_text: str) -> AlertAnalysisResponse:
        if self.client is None:
            raise AppError(
                message="OpenAI API key is not configured.",
                code="openai_api_key_missing",
                status_code=503,
                details=["Set OPENAI_API_KEY in backend/.env before using /analyze-alert."],
            )

        try:
            if hasattr(self.client, "responses"):
                return await self._summarize_with_responses_api(alert_text)
            return await self._summarize_with_chat_completions(alert_text)
        except (APIConnectionError, APITimeoutError) as exc:
            raise AppError(
                message="Could not reach OpenAI while analyzing the alert.",
                code="openai_connection_error",
                status_code=503,
            ) from exc
        except APIStatusError as exc:
            raise AppError(
                message="OpenAI returned an error while analyzing the alert.",
                code="openai_api_error",
                status_code=502,
                details=[str(exc.status_code)],
            ) from exc

    async def _summarize_with_responses_api(self, alert_text: str) -> AlertAnalysisResponse:
        # Structured outputs keep the API response aligned with AlertAnalysisResponse.
        response = await self.client.responses.parse(
            model=self.model,
            input=[
                {"role": "system", "content": SYSTEM_PROMPT},
                {"role": "user", "content": alert_text},
            ],
            text_format=AlertAnalysisResponse,
        )

        for output in response.output:
            if output.type != "message":
                continue
            for item in output.content:
                if item.type == "refusal":
                    raise AppError(
                        message="The alert could not be analyzed by the model.",
                        code="openai_refusal",
                        status_code=422,
                        details=[item.refusal],
                    )
                if getattr(item, "parsed", None):
                    return item.parsed

        raise AppError(
            message="OpenAI response did not include a valid alert analysis.",
            code="openai_parse_error",
            status_code=502,
        )

    async def _summarize_with_chat_completions(self, alert_text: str) -> AlertAnalysisResponse:
        completion = await self.client.beta.chat.completions.parse(
            model=self.model,
            messages=[
                {"role": "system", "content": SYSTEM_PROMPT},
                {"role": "user", "content": alert_text},
            ],
            response_format=AlertAnalysisResponse,
        )
        message = completion.choices[0].message

        if message.refusal:
            raise AppError(
                message="The alert could not be analyzed by the model.",
                code="openai_refusal",
                status_code=422,
                details=[message.refusal],
            )
        if message.parsed:
            return message.parsed

        raise AppError(
            message="OpenAI response did not include a valid alert analysis.",
            code="openai_parse_error",
            status_code=502,
        )


openai_alert_service = OpenAIAlertService()
