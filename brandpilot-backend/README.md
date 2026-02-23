# BrandPilot Backend (FastAPI)

## Run locally

1. Create virtual env and activate it.
2. Install dependencies:

```bash
pip install -r requirements.txt
```

3. Copy env file:

```bash
cp .env.example .env
```

4. Start server:

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Server docs:
- Swagger: http://localhost:8000/docs
- Health: http://localhost:8000/health

## First module endpoint

`POST /v1/idea/understand`

Sample body:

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

MongoDB Atlas is optional. If `MONGODB_URI` is set, requests are persisted in `idea_runs` collection.
