from app.models.plan import BrandPlanPayload, BrandPlanRequest
from app.services.llm_client import try_openrouter_full_plan


class PlanEngine:
    async def run(self, payload: BrandPlanRequest) -> tuple[BrandPlanPayload, str]:
        llm_result = await try_openrouter_full_plan(payload)
        if llm_result:
            return llm_result, "llm"
        return self._fallback_plan(payload), "fallback"

    @staticmethod
    def _fallback_plan(payload: BrandPlanRequest) -> BrandPlanPayload:
        market_size = "PKR 2.4 Trillion"
        if payload.category.lower().startswith("jewel"):
            market_size = "PKR 450 Billion"

        budget_10 = round(payload.budget_pkr * 0.1)
        budget_40 = round(payload.budget_pkr * 0.4)

        return BrandPlanPayload.model_validate(
            {
                "market_research": {
                    "target_audience": [
                        {
                            "name": payload.target_audience,
                            "description": f"{payload.target_audience} customers in {payload.city}, Pakistan seeking {payload.style.lower()} {payload.category.lower()} options.",
                        },
                        {
                            "name": "Social Commerce Buyers",
                            "description": "Instagram and TikTok-first shoppers who compare brands via reels and influencer content.",
                        },
                    ],
                    "competitor_analysis": [
                        {"name": "Khaadi", "positioning": "Heritage Premium"},
                        {"name": "Sapphire", "positioning": "Modern Lifestyle"},
                        {"name": "J.", "positioning": "Affordable Chic"},
                    ],
                    "market_size": market_size,
                    "growth_rate": "18% YoY",
                    "key_trends": [
                        "Mobile-first shopping and COD preference remain dominant in Pakistan",
                        "Influencer-led discovery outperforms static ad creatives",
                        f"Strong potential for {payload.style.lower()} branding in {payload.city}",
                        "Trust-building through reviews and WhatsApp support is critical",
                    ],
                },
                "brand_names": [
                    {
                        "name": "NoorCraft",
                        "tagline": "Crafted with Light",
                        "reason": "Memorable bilingual resonance and premium handcrafted positioning.",
                    },
                    {
                        "name": "Zohoor",
                        "tagline": "Where Heritage Meets Modernity",
                        "reason": "Balances traditional roots with modern brand storytelling.",
                    },
                    {
                        "name": f"{payload.city[0].upper()}ure Label",
                        "tagline": "Authentically You",
                        "reason": "Scalable, category-flexible name suitable for digital-first growth.",
                    },
                ],
                "brand_identity": {
                    "core_mission": f"Enable founders in {payload.city} to build trusted Pakistan-first {payload.category.lower()} brands with strong margins and lasting identity.",
                    "personality_traits": [
                        {"trait": "Professional", "score": 85},
                        {"trait": "Approachable", "score": 74},
                        {"trait": "Innovative", "score": 89},
                        {"trait": "Trustworthy", "score": 82},
                    ],
                    "primary_palette": ["#4F46E5", "#EC4899", "#10B981"],
                    "typography": "Inter Tight / Manrope",
                },
                "pricing_strategy": {
                    "recommended_price_range": f"PKR {budget_10:,} – {budget_40:,}",
                    "pricing_model": "DTC + Marketplace"
                    if payload.business_model.lower() == "online"
                    else "Retail + Wholesale",
                    "margin_estimate": "45–60%",
                    "tips": [
                        "Use charm pricing for key products",
                        "Bundle products to increase average order value",
                        "Launch with a hero SKU and two add-ons",
                        "Use festival windows (Eid, wedding season) for promos",
                    ],
                },
                "selling_guide": {
                    "channels": [
                        {
                            "name": "Instagram Shop",
                            "priority": "High",
                            "description": "Primary channel for discovery, trust signals, and conversion.",
                        },
                        {
                            "name": "Daraz.pk",
                            "priority": "High",
                            "description": "Marketplace access with built-in demand and fulfillment systems.",
                        },
                        {
                            "name": "WhatsApp Business",
                            "priority": "Medium",
                            "description": "Direct communication for high-intent and repeat buyers.",
                        },
                    ],
                    "sales_tips": [
                        "Respond to DMs within 2 hours",
                        "Offer COD with transparent return policy",
                        "Collaborate with micro-influencers in target city",
                        "Collect and post UGC/testimonials weekly",
                    ],
                },
                "website_content": {
                    "hero_headline": f"{payload.style} {payload.category} — Made for Pakistan",
                    "hero_subheadline": f"Designed for {payload.city} shoppers who want style, quality, and confidence in every purchase.",
                    "about_section": f"We are a {payload.city}-born {payload.category.lower()} brand focused on authentic design, smart pricing, and reliable customer experience.",
                    "cta_text": "Shop the Collection →",
                },
                "social_plan": {
                    "platforms": [
                        {
                            "name": "Instagram",
                            "frequency": "Daily",
                            "content_type": "Reels, product shoots, testimonials",
                        },
                        {
                            "name": "TikTok",
                            "frequency": "3x/week",
                            "content_type": "Behind-the-scenes, trends, styling",
                        },
                        {
                            "name": "Facebook",
                            "frequency": "4x/week",
                            "content_type": "Community posts, offers, retargeting creatives",
                        },
                    ],
                    "hashtags": [
                        f"#{payload.category.replace(' ', '')}Pakistan",
                        f"#Made{payload.city.replace(' ', '')}",
                        "#PakistaniFashion",
                        "#LocalBrand",
                        "#ShopPakistan",
                    ],
                    "content_ideas": [
                        "Founder story and brand mission reel",
                        "Before-after styling carousel",
                        "Customer review spotlight post",
                        "Product quality and packaging walkthrough",
                    ],
                },
                "execution_plan": {
                    "phases": [
                        {
                            "phase": "Foundation",
                            "duration": "Weeks 1–2",
                            "tasks": [
                                "Finalize brand name and secure domain",
                                "Set up social handles and visual kit",
                                "Define first SKU lineup and suppliers",
                                "Set pricing and launch offer",
                            ],
                        },
                        {
                            "phase": "Build",
                            "duration": "Weeks 3–6",
                            "tasks": [
                                "Build storefront and payment flow",
                                "Produce launch content bank",
                                "Set COD and fulfillment SOP",
                                "Run pre-launch waitlist campaign",
                            ],
                        },
                        {
                            "phase": "Launch",
                            "duration": "Weeks 7–10",
                            "tasks": [
                                "Launch paid ads and influencer collabs",
                                "List top SKUs on marketplace",
                                "Track CAC, ROAS, and conversion rate",
                                "Optimize creatives weekly",
                            ],
                        },
                        {
                            "phase": "Scale",
                            "duration": "Weeks 11–12+",
                            "tasks": [
                                "Expand SKU depth on top categories",
                                "Retain customers with bundles and loyalty",
                                "Scale winning channels",
                                "Prepare wholesale/seasonal expansion",
                            ],
                        },
                    ],
                    "total_timeline": "12 weeks to launch",
                    "budget_breakdown": [
                        {
                            "item": "Product/Inventory",
                            "percentage": 40,
                            "amount": round(payload.budget_pkr * 0.4),
                        },
                        {
                            "item": "Marketing & Ads",
                            "percentage": 25,
                            "amount": round(payload.budget_pkr * 0.25),
                        },
                        {
                            "item": "Website & Tech",
                            "percentage": 15,
                            "amount": round(payload.budget_pkr * 0.15),
                        },
                        {
                            "item": "Branding & Design",
                            "percentage": 12,
                            "amount": round(payload.budget_pkr * 0.12),
                        },
                        {
                            "item": "Operations",
                            "percentage": 8,
                            "amount": round(payload.budget_pkr * 0.08),
                        },
                    ],
                },
            }
        )
