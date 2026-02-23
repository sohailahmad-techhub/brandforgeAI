# BrandForge AI

BrandForge AI is an AI-powered platform that helps aspiring entrepreneurs launch brands in Pakistan faster and smarter. It combines market-aware strategy, brand identity direction, naming support, and launch planning into one guided workflow. Instead of spending weeks on research and planning, users can generate practical, localized brand insights in minutes. The platform is built for speed, clarity, and execution. So founders can move from idea to launch with confidence.

## Live Deployment

- Frontend (Vercel): https://brandforgeai.vercel.app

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

Create `brandpilot-backend/.env`:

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



## Team

### Team Leader

- Khush Bakht — Team Leader, Backend Developer

### Team Members

- Sohail Ahmad — Frontend Developer
- Sadia Arif Cheema — Documentation/Presentation
- Usama Shafqat 


