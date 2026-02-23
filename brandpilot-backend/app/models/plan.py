from pydantic import BaseModel, Field


class BrandPlanRequest(BaseModel):
    category: str = Field(min_length=2, max_length=120)
    city: str = Field(min_length=2, max_length=120)
    target_audience: str = Field(min_length=2, max_length=120)
    budget_pkr: int = Field(ge=5000, le=50_000_000)
    style: str = Field(min_length=2, max_length=120)
    business_model: str = Field(min_length=2, max_length=120)
    idea: str | None = Field(default=None, max_length=2000)


class TargetAudienceItem(BaseModel):
    name: str
    description: str


class CompetitorItem(BaseModel):
    name: str
    positioning: str


class MarketResearch(BaseModel):
    target_audience: list[TargetAudienceItem]
    competitor_analysis: list[CompetitorItem]
    market_size: str
    growth_rate: str
    key_trends: list[str]


class BrandNameItem(BaseModel):
    name: str
    tagline: str
    reason: str


class PersonalityTrait(BaseModel):
    trait: str
    score: int = Field(ge=0, le=100)


class BrandIdentity(BaseModel):
    core_mission: str
    personality_traits: list[PersonalityTrait]
    primary_palette: list[str]
    typography: str


class PricingStrategy(BaseModel):
    recommended_price_range: str
    pricing_model: str
    margin_estimate: str
    tips: list[str]


class ChannelItem(BaseModel):
    name: str
    priority: str
    description: str


class SellingGuide(BaseModel):
    channels: list[ChannelItem]
    sales_tips: list[str]


class WebsiteContent(BaseModel):
    hero_headline: str
    hero_subheadline: str
    about_section: str
    cta_text: str


class SocialPlatformItem(BaseModel):
    name: str
    frequency: str
    content_type: str


class SocialPlan(BaseModel):
    platforms: list[SocialPlatformItem]
    hashtags: list[str]
    content_ideas: list[str]


class ExecutionPhase(BaseModel):
    phase: str
    duration: str
    tasks: list[str]


class BudgetItem(BaseModel):
    item: str
    percentage: int = Field(ge=0, le=100)
    amount: int


class ExecutionPlan(BaseModel):
    phases: list[ExecutionPhase]
    total_timeline: str
    budget_breakdown: list[BudgetItem]


class BrandPlanPayload(BaseModel):
    market_research: MarketResearch
    brand_names: list[BrandNameItem]
    brand_identity: BrandIdentity
    pricing_strategy: PricingStrategy
    selling_guide: SellingGuide
    website_content: WebsiteContent
    social_plan: SocialPlan
    execution_plan: ExecutionPlan


class BrandPlanResponse(BaseModel):
    module: str = "plan_orchestrator"
    status: str = "ok"
    source: str
    data: BrandPlanPayload
