from pathlib import Path
from typing import Any

from app.core.config import settings
from app.schemas.chat import ChatResponse, SourceDocument
from app.utils.errors import AppError


class CybersecurityRAGService:
    """Lazy local RAG pipeline using Markdown files, OpenAI embeddings, and ChromaDB."""

    def __init__(self) -> None:
        self._vector_store: Any | None = None

    def answer_question(self, question: str) -> ChatResponse:
        try:
            vector_store = self._get_vector_store()
            retriever = vector_store.as_retriever(search_kwargs={"k": 3})
            documents = retriever.invoke(question)

            if not documents:
                return ChatResponse(
                    answer="I do not know from the current CyberShield AI knowledge base.",
                    sources=[],
                )

            context = self._format_context(documents)
            chain = self._get_prompt() | self._get_chat_model()
            response = chain.invoke({"context": context, "question": question})

            return ChatResponse(
                answer=str(response.content),
                sources=[
                    SourceDocument(
                        source=str(document.metadata.get("source", "unknown")),
                        preview=document.page_content[:240],
                    )
                    for document in documents
                ],
            )
        except AppError:
            raise
        except Exception as exc:
            raise AppError(
                message="The cybersecurity knowledge chatbot could not complete the request.",
                code="rag_chat_error",
                status_code=502,
                details=[exc.__class__.__name__],
            ) from exc

    def _get_vector_store(self) -> Any:
        self._ensure_api_key()
        self._ensure_rag_dependencies()

        if self._vector_store is not None:
            return self._vector_store

        from langchain_chroma import Chroma
        from langchain_openai import OpenAIEmbeddings

        embeddings = OpenAIEmbeddings(
            model=settings.openai_embedding_model,
            api_key=settings.openai_api_key,
        )
        persist_directory = Path(settings.chroma_persist_directory)
        knowledge_base_directory = Path(settings.knowledge_base_directory)

        # Reuse a persisted Chroma index when it exists; otherwise build it once.
        if self._has_existing_chroma_index(persist_directory):
            self._vector_store = Chroma(
                collection_name="cybershield_knowledge",
                persist_directory=str(persist_directory),
                embedding_function=embeddings,
            )
            return self._vector_store

        documents = self._load_knowledge_documents(knowledge_base_directory)
        if not documents:
            raise AppError(
                message="No cybersecurity knowledge documents were found.",
                code="knowledge_base_empty",
                status_code=500,
                details=[str(knowledge_base_directory)],
            )

        self._vector_store = Chroma.from_documents(
            documents=documents,
            embedding=embeddings,
            collection_name="cybershield_knowledge",
            persist_directory=str(persist_directory),
        )
        return self._vector_store

    def _get_chat_model(self) -> Any:
        from langchain_openai import ChatOpenAI

        return ChatOpenAI(
            model=settings.openai_model,
            api_key=settings.openai_api_key,
            temperature=0,
        )

    def _get_prompt(self) -> Any:
        from langchain_core.prompts import ChatPromptTemplate

        return ChatPromptTemplate.from_messages(
            [
                (
                    "system",
                    (
                        "You are CyberShield AI, a beginner-friendly cybersecurity assistant. "
                        "Answer using only the retrieved context. If the context does not "
                        "contain the answer, say you do not know from the knowledge base. "
                        "Keep recommendations defensive, practical, and concise.\n\n"
                        "Context:\n{context}"
                    ),
                ),
                ("human", "{question}"),
            ]
        )

    def _ensure_api_key(self) -> None:
        if not settings.openai_api_key:
            raise AppError(
                message="OpenAI API key is not configured.",
                code="openai_api_key_missing",
                status_code=503,
                details=["Set OPENAI_API_KEY in backend/.env before using /chat."],
            )

    def _ensure_rag_dependencies(self) -> None:
        try:
            import langchain_chroma  # noqa: F401
            import langchain_openai  # noqa: F401
            import langchain_core  # noqa: F401
        except ImportError as exc:
            raise AppError(
                message="RAG dependencies are not installed.",
                code="rag_dependencies_missing",
                status_code=500,
                details=["Run pip install -r backend/requirements.txt."],
            ) from exc

    def _load_knowledge_documents(self, directory: Path) -> list[Any]:
        from langchain_core.documents import Document

        documents: list[Any] = []
        for path in sorted(directory.glob("*.md")):
            text = path.read_text(encoding="utf-8").strip()
            if not text:
                continue
            chunks = self._chunk_text(text)
            documents.extend(
                Document(
                    page_content=chunk,
                    metadata={"source": path.name},
                )
                for chunk in chunks
            )
        return documents

    def _chunk_text(self, text: str, chunk_size: int = 900, overlap: int = 120) -> list[str]:
        chunks: list[str] = []
        start = 0
        while start < len(text):
            end = start + chunk_size
            chunks.append(text[start:end])
            if end >= len(text):
                break
            start = max(0, end - overlap)
        return chunks

    def _format_context(self, documents: list[Any]) -> str:
        return "\n\n".join(
            f"Source: {document.metadata.get('source', 'unknown')}\n{document.page_content}"
            for document in documents
        )

    def _has_existing_chroma_index(self, persist_directory: Path) -> bool:
        return persist_directory.exists() and any(persist_directory.iterdir())


rag_service = CybersecurityRAGService()
