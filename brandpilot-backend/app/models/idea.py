from pydantic import BaseModel, Field


class IdeaUnderstandingRequest(BaseModel):
    idea: str = Field(min_length=8, max_length=2000)
    category: str = Field(min_length=2, max_length=120)
    city: str = Field(min_length=2, max_length=120)
    target_audience: str = Field(min_length=2, max_length=120)
    style: str = Field(min_length=2, max_length=120)
    budget_pkr: int = Field(ge=5000, le=50_000_000)
    business_model: str = Field(min_length=2, max_length=120)


class IdeaUnderstandingOutput(BaseModel):
    problem_statement: str
    target_customer_pakistan: str
    budget_band_pkr: str
    brand_direction_summary: str
    missing_info_questions: list[str]
    confidence_score: float = Field(ge=0.0, le=1.0)


class IdeaUnderstandingResponse(BaseModel):
    module: str = "idea_understanding"
    status: str = "ok"
    data: IdeaUnderstandingOutput
