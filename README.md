# BrandForge AI

BrandForge AI is an AI-powered brand launch assistant for Pakistan. It helps generate end-to-end brand planning outputs such as idea understanding, brand identity direction, naming, positioning, and launch strategy.

## Live Deployment

- Frontend (Vercel): https://brandforgeai.vercel.app
- Backend (Render): https://brandforge-ai-backend.onrender.com
- Backend Health Check: https://brandforge-ai-backend.onrender.com/health

## Project Overview

This repository contains:

- Frontend: Next.js app (App Router, TypeScript, Tailwind CSS)
- Backend: FastAPI service for AI orchestration and API endpoints
- LLM Provider: OpenRouter (using Google Gemma free model)

## High-Level Architecture

1. User opens frontend on Vercel.
2. Frontend sends API calls to FastAPI backend on Render.
3. Backend calls OpenRouter for LLM generation.
4. Backend returns structured JSON responses to frontend.
5. Frontend renders the generated brand plan.

## Tech Stack

### Frontend

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Zustand (state management)
- Framer Motion

### Backend

- FastAPI
- Python 3.11
- Uvicorn

### AI / LLM

- OpenRouter API
- Model: `google/gemma-3-4b-it:free`

## Repository Structure

```text
brandpilot-ai/
├─ src/                      # Next.js frontend
├─ public/                   # Static assets
├─ brandpilot-backend/
│  ├─ app/                   # FastAPI app code
│  ├─ requirements.txt
│  ├─ runtime.txt            # Python version for Render
│  └─ .python-version
├─ package.json
└─ README.md
```

## Prerequisites

- Node.js 20+
- npm 10+
- Python 3.11+
- pip
- OpenRouter API key

## Local Development Setup

### 1) Clone repository

```bash
git clone https://github.com/khush-bakht/brandforge-ai.git
cd brandforge-ai
```

### 2) Start backend (FastAPI)

```bash
cd brandpilot-backend
python -m venv .venv
# Windows
.venv\Scripts\activate
# macOS/Linux
# source .venv/bin/activate

pip install -r requirements.txt
```

Create or update `brandpilot-backend/.env`:

```dotenv
APP_NAME=BrandForge Backend
APP_ENV=dev
FRONTEND_ORIGIN=http://localhost:3000

OPENROUTER_API_KEY=your_openrouter_api_key
OPENROUTER_MODEL=google/gemma-3-4b-it:free

```

Run backend:

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Backend URLs:

- http://localhost:8000/health
- http://localhost:8000/docs

### 3) Start frontend (Next.js)

In a new terminal:

```bash
cd brandpilot-ai
npm install
```

Create `.env.local` in repo root:

```dotenv
NEXT_PUBLIC_BACKEND_URL=http://localhost:8000
NEXT_PUBLIC_ALLOW_LOCAL_FALLBACK=false
```

Run frontend:

```bash
npm run dev
```


## API Endpoints

- `GET /health`
- `POST /v1/idea/understand`
- `POST /v1/plan/generate`


## Team

### Team Leader

- Khush Bakht — Team Leader, Backend Developer

### Team Members

- Sohail Ahmad — Frontend Developer
- Sadia Arif Cheema — Documentation 
- Usama Shafqat 


