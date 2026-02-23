# BrandForge Backend (FastAPI)

FastAPI backend for BrandForge AI. It exposes endpoints for idea understanding and full brand plan generation using OpenRouter.

## Stack

- FastAPI
- Uvicorn
- Python 3.11
- Pydantic / pydantic-settings
- httpx
- OpenRouter API (`google/gemma-3-4b-it:free`)
- Motor / PyMongo (optional)

## Local Run

### 1) Create and activate virtual environment

```bash
python -m venv .venv
# Windows
.venv\Scripts\activate
# macOS/Linux
# source .venv/bin/activate
```

### 2) Install dependencies

```bash
pip install -r requirements.txt
```

### 3) Configure environment

Create `.env` in this folder:

```dotenv
APP_NAME=BrandForge Backend
APP_ENV=dev
FRONTEND_ORIGIN=http://localhost:3000

OPENROUTER_API_KEY=your_openrouter_api_key
OPENROUTER_MODEL=google/gemma-3-4b-it:free

MONGODB_URI=
MONGODB_DB=brandforge
```

### 4) Start server

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

## Available Endpoints

- `GET /health`
- `POST /v1/idea/understand`
- `POST /v1/plan/generate`

## API Docs

- Swagger UI: http://localhost:8000/docs
- OpenAPI JSON: http://localhost:8000/openapi.json

## Sample Request

`POST /v1/idea/understand`

```json
{
  "idea": "I want to launch an affordable minimalist abaya brand for working women",
  "category": "Clothing & Fashion",
  "city": "Lahore",
  "target_audience": "Professionals",
  "style": "Minimalist",
  "budget_pkr": 120000,
  "business_model": "Online"
}
```

## Deployment Notes (Render)

- Root directory: `brandpilot-backend`
- Build command: `pip install -r requirements.txt`
- Start command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
- Health check path: `/health`
- Python version pin: `runtime.txt` and `.python-version`

## Notes

- MongoDB is optional.
- If `MONGODB_URI` is empty, backend still runs normally.
