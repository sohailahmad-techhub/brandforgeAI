from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.db.mongo import connect_mongo, disconnect_mongo, is_mongo_enabled
from app.routers.idea import router as idea_router
from app.routers.plan import router as plan_router


@asynccontextmanager
async def lifespan(_: FastAPI):
    if is_mongo_enabled():
        await connect_mongo()
    yield
    await disconnect_mongo()


app = FastAPI(title=settings.app_name, version="0.1.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.frontend_origin],
    allow_origin_regex=r"https?://(localhost|127\.0\.0\.1)(:\\d+)?$",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


from fastapi import Request

@app.get("/health{extra:path}")
async def health(request: Request, extra: str = ""):
    # ignores trailing spaces
    return {
        "status": "ok",
        "service": settings.app_name,
        "env": settings.app_env,
        "mongo_enabled": is_mongo_enabled(),
    }


app.include_router(idea_router)
app.include_router(plan_router)

# uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
