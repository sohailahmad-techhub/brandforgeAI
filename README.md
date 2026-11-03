# BrandForge AI

BrandForge AI is an AI-powered platform that helps aspiring entrepreneurs launch brands in Pakistan faster and smarter. It combines market-aware strategy, brand identity direction, naming support, and launch planning in one guided workflow. Instead of spending weeks on research and planning, users can generate practical, localized brand insights in minutes.

Built by a team of four for a Generative AI hackathon.

**Live demo:** https://brandforgeai.vercel.app

## My contribution

I was the **Frontend Developer** on this project. I built the Next.js interface (App Router, TypeScript, Tailwind CSS) that takes the founder's input, calls the FastAPI backend, and renders the generated brand plan from its JSON responses. The backend and AI orchestration were built by the team leader, Khush Bakht.

## What it does

- City-based market research for Pakistan
- PKR pricing strategy
- Brand identity guidance and naming support
- Website content and social media plans
- Step-by-step selling instructions

## Architecture

1. The user opens the frontend (Next.js, hosted on Vercel).
2. The frontend sends API calls to the FastAPI backend (hosted on Render).
3. The backend calls OpenRouter for LLM generation.
4. The backend returns structured JSON.
5. The frontend renders the generated brand plan.

## Tech stack

| Layer | Tools |
| --- | --- |
| Frontend | Next.js 16, React 19, TypeScript, Tailwind CSS 4 |
| Backend | FastAPI, Python 3.11, Uvicorn |
| AI / LLM | OpenRouter API, `google/gemma-3-4b-it:free` |
| Hosting | Vercel (frontend), Render (backend) |

## Repository structure

```text
brandforgeAI/
├─ src/                      # Next.js frontend
├─ public/                   # Static assets
├─ brandpilot-backend/       # FastAPI backend
│  ├─ app/                   # FastAPI app code
│  ├─ requirements.txt
│  ├─ runtime.txt            # Python version for Render
│  └─ .python-version
├─ package.json
└─ README.md
```

## Run it locally

Prerequisites: Node.js 20+, npm 10+, Python 3.11+, and an OpenRouter API key.

### 1) Clone the repository

```bash
git clone https://github.com/sohailahmad-techhub/brandforgeAI.git
cd brandforgeAI
```

### 2) Start the backend (FastAPI)

```bash
cd brandpilot-backend
python -m venv .venv
# Windows
.venv\Scripts\activate
# macOS/Linux
# source .venv/bin/activate

pip install -r requirements.txt
```

Create `brandpilot-backend/.env`:

```dotenv
APP_NAME=BrandForge Backend
APP_ENV=dev
FRONTEND_ORIGIN=http://localhost:3000

OPENROUTER_API_KEY=your_openrouter_api_key
OPENROUTER_MODEL=google/gemma-3-4b-it:free
```

Run it:

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Health check: http://localhost:8000/health. API docs: http://localhost:8000/docs.

### 3) Start the frontend (Next.js)

In a new terminal, from the repository root:

```bash
npm install
```

Create `.env.local` in the repository root:

```dotenv
NEXT_PUBLIC_BACKEND_URL=http://localhost:8000
NEXT_PUBLIC_ALLOW_LOCAL_FALLBACK=false
```

```bash
npm run dev
```

## Team

- Khush Bakht: Team Leader, Backend Developer ([original team repository](https://github.com/khush-bakht/brandforge-ai))
- Sohail Ahmad: Frontend Developer
- Sadia Arif Cheema: Documentation and Presentation
- Usama Shafqat
