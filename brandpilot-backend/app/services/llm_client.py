import json
import logging
import re

import httpx

from app.core.config import settings
from app.models.idea import IdeaUnderstandingOutput, IdeaUnderstandingRequest
from app.models.plan import BrandPlanPayload, BrandPlanRequest


logger = logging.getLogger(__name__)


def _extract_json_object(content: str) -> dict | None:
    try:
        return json.loads(content)
    except json.JSONDecodeError:
        match = re.search(r"\{[\s\S]*\}", content)
        if not match:
            return None
        try:
            return json.loads(match.group(0))
        except json.JSONDecodeError:
            return None


def _normalize_plan_payload(parsed: dict) -> dict:
    normalized = dict(parsed)

    brand_identity = normalized.get("brand_identity")
    if isinstance(brand_identity, dict):
        typography = brand_identity.get("typography")
        if isinstance(typography, list):
            brand_identity["typography"] = " / ".join(str(item) for item in typography)
        elif isinstance(typography, dict):
            heading = typography.get("heading")
            body = typography.get("body")
            if heading and body:
                brand_identity["typography"] = f"{heading} / {body}"
            else:
                brand_identity["typography"] = " / ".join(str(v) for v in typography.values())

    selling_guide = normalized.get("selling_guide")
    if isinstance(selling_guide, dict):
        channels = selling_guide.get("channels")
        if isinstance(channels, list):
            for channel in channels:
                if isinstance(channel, dict) and "priority" in channel:
                    priority = channel.get("priority")
                    if isinstance(priority, int):
                        mapping = {1: "High", 2: "Medium", 3: "Low"}
                        channel["priority"] = mapping.get(priority, str(priority))
                    elif priority is not None:
                        channel["priority"] = str(priority)

    execution_plan = normalized.get("execution_plan")
    if isinstance(execution_plan, dict):
        budget_breakdown = execution_plan.get("budget_breakdown")
        if isinstance(budget_breakdown, dict):
            execution_plan["budget_breakdown"] = [budget_breakdown]
        elif not isinstance(budget_breakdown, list):
            execution_plan["budget_breakdown"] = []

        for item in execution_plan.get("budget_breakdown", []):
            if isinstance(item, dict):
                percentage = item.get("percentage")
                amount = item.get("amount")
                if isinstance(percentage, str):
                    digits = re.sub(r"[^0-9]", "", percentage)
                    item["percentage"] = int(digits) if digits else 0
                if isinstance(amount, str):
                    digits = re.sub(r"[^0-9]", "", amount)
                    item["amount"] = int(digits) if digits else 0

    return normalized


async def _openrouter_chat(
    *,
    model: str,
    system_prompt: str,
    user_prompt: str,
    title: str,
    temperature: float,
    timeout: int,
    force_json_format: bool,
) -> dict | None:
    combined_prompt = (
        "You must follow these instructions exactly.\n"
        f"{system_prompt}\n\n"
        "User request:\n"
        f"{user_prompt}"
    )

    body: dict = {
        "model": model,
        "messages": [
            {"role": "user", "content": combined_prompt},
        ],
        "temperature": temperature,
    }
    if force_json_format:
        body["response_format"] = {"type": "json_object"}

    headers = {
        "Authorization": f"Bearer {settings.openrouter_api_key}",
        "Content-Type": "application/json",
        "HTTP-Referer": "https://brandpilot.local",
        "X-Title": title,
    }

    async with httpx.AsyncClient(timeout=timeout) as client:
        resp = await client.post("https://openrouter.ai/api/v1/chat/completions", json=body, headers=headers)
        resp.raise_for_status()
        content = resp.json()["choices"][0]["message"]["content"]
        return _extract_json_object(content)


async def try_openrouter_idea_understanding(payload: IdeaUnderstandingRequest) -> IdeaUnderstandingOutput | None:
    if not settings.openrouter_api_key:
        return None

    system_prompt = (
        "You are a startup assistant for Pakistani fashion/jewellery founders. "
        "Return strictly valid JSON only with keys: problem_statement, target_customer_pakistan, "
        "budget_band_pkr, brand_direction_summary, missing_info_questions, confidence_score."
    )

    user_prompt = (
        f"Idea: {payload.idea}\n"
        f"Category: {payload.category}\n"
        f"City: {payload.city}\n"
        f"Target audience: {payload.target_audience}\n"
        f"Style: {payload.style}\n"
        f"Budget PKR: {payload.budget_pkr}\n"
        f"Business model: {payload.business_model}\n"
    )

    try:
        parsed = await _openrouter_chat(
            model=settings.openrouter_model,
            system_prompt=system_prompt,
            user_prompt=user_prompt,
            title="BrandPilot-Idea-Engine",
            temperature=0.4,
            timeout=25,
            force_json_format=False,
        )
        if parsed is None:
            return None
        return IdeaUnderstandingOutput.model_validate(parsed)
    except Exception:
        logger.exception("Idea engine OpenRouter call failed")
        try:
            parsed = await _openrouter_chat(
                model=settings.openrouter_model,
                system_prompt=system_prompt,
                user_prompt=user_prompt,
                title="BrandPilot-Idea-Engine",
                temperature=0.4,
                timeout=25,
                force_json_format=True,
            )
            if parsed is None:
                return None
            return IdeaUnderstandingOutput.model_validate(parsed)
        except Exception:
            logger.exception("Idea engine OpenRouter retry without response_format failed")
            return None


async def try_openrouter_full_plan(payload: BrandPlanRequest) -> BrandPlanPayload | None:
    if not settings.openrouter_api_key:
        return None

    system_prompt = (
        "You are an expert startup launch strategist for Pakistan-focused clothing and jewellery brands. "
        "Return strictly valid JSON only. Do not return markdown. "
        "Use exactly these keys and structure: "
        "market_research{target_audience[{name,description}],competitor_analysis[{name,positioning}],market_size,growth_rate,key_trends[]},"
        "brand_names[{name,tagline,reason}],"
        "brand_identity{core_mission,personality_traits[{trait,score}],primary_palette[],typography},"
        "pricing_strategy{recommended_price_range,pricing_model,margin_estimate,tips[]},"
        "selling_guide{channels[{name,priority,description}],sales_tips[]},"
        "website_content{hero_headline,hero_subheadline,about_section,cta_text},"
        "social_plan{platforms[{name,frequency,content_type}],hashtags[],content_ideas[]},"
        "execution_plan{phases[{phase,duration,tasks[]}],total_timeline,budget_breakdown[{item,percentage,amount}]}. "
        "Use realistic PKR values and Pakistan market context."
    )

    idea_text = payload.idea or (
        f"Launch a {payload.style} {payload.category} brand in {payload.city} with {payload.budget_pkr} PKR budget"
    )

    user_prompt = (
        f"Idea: {idea_text}\n"
        f"Category: {payload.category}\n"
        f"City: {payload.city}\n"
        f"Target audience: {payload.target_audience}\n"
        f"Style: {payload.style}\n"
        f"Budget PKR: {payload.budget_pkr}\n"
        f"Business model: {payload.business_model}\n"
    )

    try:
        parsed = await _openrouter_chat(
            model=settings.openrouter_model,
            system_prompt=system_prompt,
            user_prompt=user_prompt,
            title="BrandPilot-Plan-Orchestrator",
            temperature=0.5,
            timeout=35,
            force_json_format=False,
        )
        if parsed is None:
            return None
        return BrandPlanPayload.model_validate(_normalize_plan_payload(parsed))
    except Exception:
        logger.exception("Plan engine OpenRouter call failed")
        try:
            parsed = await _openrouter_chat(
                model=settings.openrouter_model,
                system_prompt=system_prompt,
                user_prompt=user_prompt,
                title="BrandPilot-Plan-Orchestrator",
                temperature=0.5,
                timeout=35,
                force_json_format=True,
            )
            if parsed is None:
                return None
            return BrandPlanPayload.model_validate(_normalize_plan_payload(parsed))
        except Exception:
            logger.exception("Plan engine OpenRouter retry without response_format failed")
            return None
