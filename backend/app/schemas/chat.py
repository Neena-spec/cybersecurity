from pydantic import BaseModel, Field


class ChatRequest(BaseModel):
    question: str = Field(
        ...,
        min_length=3,
        max_length=1000,
        description="Cybersecurity question to answer using the local knowledge base.",
    )


class SourceDocument(BaseModel):
    source: str
    preview: str


class ChatResponse(BaseModel):
    answer: str
    sources: list[SourceDocument]
