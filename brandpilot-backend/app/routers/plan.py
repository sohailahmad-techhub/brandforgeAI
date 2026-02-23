from datetime import datetime, timezone

from fastapi import APIRouter

from app.db.mongo import get_db
from app.models.plan import BrandPlanRequest, BrandPlanResponse
from app.services.plan_engine import PlanEngine

router = APIRouter(prefix="/v1/plan", tags=["plan"])
engine = PlanEngine()


@router.post("/generate", response_model=BrandPlanResponse)
async def generate_plan(payload: BrandPlanRequest) -> BrandPlanResponse:
    plan, source = await engine.run(payload)

    db = get_db()
    if db is not None:
        await db.plan_runs.insert_one(
            {
                "module": "plan_orchestrator",
                "source": source,
                "created_at": datetime.now(timezone.utc),
                "input": payload.model_dump(),
                "output": plan.model_dump(),
            }
        )

    return BrandPlanResponse(source=source, data=plan)
