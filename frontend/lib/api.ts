export type AlertAnalysisRequest = {
  alert_text: string;
};

export type AlertAnalysisResponse = {
  summary: string;
  severity: "low" | "medium" | "high" | "critical";
  threat_type: string;
  recommendation: string;
};

export type ChatRequest = {
  question: string;
};

export type SourceDocument = {
  source: string;
  preview: string;
};

export type ChatResponse = {
  answer: string;
  sources: SourceDocument[];
};

type ApiErrorResponse = {
  code?: string;
  message?: string;
  details?: string[];
};

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";
const DEFAULT_TIMEOUT_MS = 45000;

export class ApiError extends Error {
  code: string;
  details: string[];

  constructor(message: string, code = "api_error", details: string[] = []) {
    super(message);
    this.name = "ApiError";
    this.code = code;
    this.details = details;
  }
}

export async function analyzeAlert(
  payload: AlertAnalysisRequest,
): Promise<AlertAnalysisResponse> {
  return postJson<AlertAnalysisResponse>("/analyze-alert", payload);
}

export async function askCybersecurityChatbot(
  payload: ChatRequest,
): Promise<ChatResponse> {
  return postJson<ChatResponse>("/chat", payload);
}

async function postJson<TResponse>(
  path: string,
  payload: unknown,
  timeoutMs = DEFAULT_TIMEOUT_MS,
): Promise<TResponse> {
  // Keep every backend call on the same timeout/error path for predictable UI states.
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
      signal: controller.signal,
    });

    if (!response.ok) {
      const error = await readApiError(response);
      throw new ApiError(
        error.message ?? "CyberShield AI request failed.",
        error.code,
        error.details,
      );
    }

    return response.json() as Promise<TResponse>;
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw new ApiError("The backend request timed out.", "request_timeout");
    }
    throw error;
  } finally {
    window.clearTimeout(timeout);
  }
}

async function readApiError(response: Response): Promise<ApiErrorResponse> {
  try {
    return (await response.json()) as ApiErrorResponse;
  } catch {
    return {
      code: `http_${response.status}`,
      message: response.statusText || "Unexpected backend error.",
    };
  }
}
