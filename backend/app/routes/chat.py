from fastapi import APIRouter

from app.schemas.chat import ChatRequest, ChatResponse
from app.services.rag_service import rag_service

router = APIRouter(tags=["chat"])


@router.post("/chat", response_model=ChatResponse)
def chat_with_knowledge_base(request: ChatRequest) -> ChatResponse:
    return rag_service.answer_question(request.question)
