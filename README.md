# CyberShield AI

CyberShield AI is a full-stack cybersecurity operations demo with AI alert analysis, RAG-based security Q&A, analytics dashboards, and PDF export.

## Features

- Next.js frontend with TypeScript, Tailwind CSS, shadcn/ui-style components, Framer Motion, and Recharts
- FastAPI backend with typed Pydantic schemas and structured JSON errors
- OpenAI-powered alert analyzer at `POST /analyze-alert`
- LangChain + ChromaDB RAG chatbot at `POST /chat`
- Local Markdown cybersecurity knowledge base
- PDF export for analyzed alerts
- Docker-ready frontend and backend

## Project Structure

```text
.
|-- backend/
|   |-- app/
|   |   |-- api/v1/endpoints/    # legacy-compatible API routes
|   |   |-- core/                # settings and environment config
|   |   |-- knowledge_base/      # local RAG markdown documents
|   |   |-- models/              # domain enums/models
|   |   |-- routes/              # primary FastAPI route modules
|   |   |-- schemas/             # request/response schemas
|   |   |-- services/            # OpenAI, RAG, and analysis logic
|   |   `-- utils/               # errors and shared helpers
|   |-- tests/
|   |-- Dockerfile
|   |-- .env.example
|   `-- requirements.txt
|-- frontend/
|   |-- app/                     # Next.js App Router pages
|   |-- components/              # reusable UI and feature components
|   |-- components/ui/           # shadcn/ui-style primitives
|   |-- lib/                     # API client, mock data, utilities
|   |-- Dockerfile
|   |-- .env.example
|   `-- package.json
|-- docker-compose.yml
`-- pytest.ini
```

## Prerequisites

- Node.js 22+
- Python 3.12+
- Docker Desktop, optional
- OpenAI API key

## Environment

Copy the example files before running locally:

```powershell
copy frontend\.env.example frontend\.env.local
copy backend\.env.example backend\.env
```

Frontend:

```env
NEXT_PUBLIC_APP_NAME="CyberShield AI"
NEXT_PUBLIC_API_BASE_URL="http://localhost:8000"
```

Backend:

```env
APP_NAME="CyberShield AI API"
APP_ENV="development"
API_V1_PREFIX="/api/v1"
CORS_ORIGINS="http://localhost:3000"
OPENAI_API_KEY="your_api_key_here"
OPENAI_MODEL="gpt-5.5"
OPENAI_EMBEDDING_MODEL="text-embedding-3-small"
CHROMA_PERSIST_DIRECTORY="./chroma_db"
KNOWLEDGE_BASE_DIRECTORY="./app/knowledge_base"
```

## Local Development

Backend:

```powershell
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Frontend:

```powershell
cd frontend
npm install
npm run dev
```

Open:

- Frontend: `http://localhost:3000`
- Backend API docs: `http://localhost:8000/docs`

## Docker

Development Compose:

```powershell
docker compose up --build
```

Production-style image builds:

```powershell
docker build -t cybershield-ai-backend ./backend
docker build -t cybershield-ai-frontend ./frontend
```

The frontend Dockerfile has a `development` target for Compose and a production `runner` target for standalone Next.js output.

## API Endpoints

Health:

```http
GET /health
```

Analyze alert:

```http
POST /analyze-alert
Content-Type: application/json

{
  "alert_text": "EDR alert: possible credential dump detected with suspicious LSASS access."
}
```

Response:

```json
{
  "summary": "Credential dumping activity was detected on an endpoint.",
  "severity": "high",
  "threat_type": "Credential Access",
  "recommendation": "Isolate the endpoint, preserve evidence, and review identity telemetry."
}
```

Chat with the knowledge base:

```http
POST /chat
Content-Type: application/json

{
  "question": "How should I respond to credential theft?"
}
```

Response:

```json
{
  "answer": "Use MFA, reset exposed passwords, and revoke active sessions.",
  "sources": [
    {
      "source": "credential_access.md",
      "preview": "Credential access describes attacker attempts..."
    }
  ]
}
```

The first `/chat` request creates a local ChromaDB index from `backend/app/knowledge_base`. The generated `backend/chroma_db` directory is ignored by git.

## Frontend Pages

- `/` - SOC dashboard with statistics, Recharts analytics, alert table, and AI summaries
- `/analyzer` - OpenAI-backed alert analysis with PDF export
- `/chatbot` - RAG chatbot connected to `/chat`
- `/reports` - mock reporting workspace

## Verification

Frontend:

```powershell
cd frontend
npm run lint
npm run build
```

Backend:

```powershell
pytest
```

Current verified status:

- Frontend lint passes
- Frontend production build passes
- Backend tests pass

## Troubleshooting

- `OPENAI_API_KEY is not configured`: add your key to `backend/.env`.
- `/chat` is slow on first use: the local ChromaDB index is being created.
- Frontend cannot reach backend: confirm `NEXT_PUBLIC_API_BASE_URL` points to `http://localhost:8000` and FastAPI is running.
- Docker command not found: install Docker Desktop and restart your terminal.
- Next.js build on Windows: this project uses `next build --webpack` because it is more reliable on some Windows filesystems.

## Security Notes

- Do not commit real `.env` files or API keys.
- AI output should support analyst workflow, not replace incident response judgment.
- The included knowledge base is sample content for demo purposes; replace it with reviewed internal guidance before production use.
