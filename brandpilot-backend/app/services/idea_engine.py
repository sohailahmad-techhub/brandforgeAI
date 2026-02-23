from app.models.idea import IdeaUnderstandingOutput, IdeaUnderstandingRequest
from app.services.llm_client import try_openrouter_idea_understanding


class IdeaUnderstandingEngine:
    async def run(self, payload: IdeaUnderstandingRequest) -> IdeaUnderstandingOutput:
        llm_result = await try_openrouter_idea_understanding(payload)
        if llm_result:
            return llm_result

        budget_band = self._budget_band(payload.budget_pkr)
        customer = (
            f"{payload.target_audience} buyers in {payload.city}, Pakistan, looking for {payload.style.lower()} "
            f"{payload.category.lower()} with reliable quality and delivery."
        )

        return IdeaUnderstandingOutput(
            problem_statement=(
                f"Founder wants to launch a {payload.category.lower()} brand in {payload.city} with a "
                f"{payload.business_model.lower()} model, but needs a clear go-to-market path and budget-smart execution."
            ),
            target_customer_pakistan=customer,
            budget_band_pkr=budget_band,
            brand_direction_summary=(
                f"Build a {payload.style.lower()} identity, start with fast-selling SKUs, prioritize Pakistan-first channels "
                f"(Instagram/WhatsApp + COD-friendly checkout), and validate demand before scaling inventory."
            ),
            missing_info_questions=[
                "What is your first 5-product launch lineup?",
                "Will you manufacture locally or source from wholesalers?",
                "What average gross margin per product are you targeting?",
                "What is your monthly content creation capacity?",
                "Do you already have a brand name shortlist and domain options?",
            ],
            confidence_score=0.81,
        )

    @staticmethod
    def _budget_band(budget: int) -> str:
        if budget <= 50_000:
            return "Starter (PKR 5,000 - 50,000)"
        if budget <= 200_000:
            return "Growth (PKR 50,001 - 200,000)"
        if budget <= 750_000:
            return "Scale (PKR 200,001 - 750,000)"
        return "Premium Scale (PKR 750,001+)"
