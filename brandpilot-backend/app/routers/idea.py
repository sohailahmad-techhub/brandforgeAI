from datetime import datetime, timezone

from fastapi import APIRouter

from app.db.mongo import get_db
from app.models.idea import IdeaUnderstandingRequest, IdeaUnderstandingResponse
from app.services.idea_engine import IdeaUnderstandingEngine

router = APIRouter(prefix="/v1/idea", tags=["idea"])
engine = IdeaUnderstandingEngine()


@router.post("/understand", response_model=IdeaUnderstandingResponse)
async def understand_idea(payload: IdeaUnderstandingRequest) -> IdeaUnderstandingResponse:
    output = await engine.run(payload)

    db = get_db()
    if db is not None:
        await db.idea_runs.insert_one(
            {
                "module": "idea_understanding",
                "created_at": datetime.now(timezone.utc),
                "input": payload.model_dump(),
                "output": output.model_dump(),
            }
        )

    return IdeaUnderstandingResponse(data=output)
