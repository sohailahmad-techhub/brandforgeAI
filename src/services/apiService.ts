import { BrandFormData, BrandPlan } from "@/store/brandStore";

interface PlanApiResponse {
    module: "plan_orchestrator";
    status: "ok";
    source: "llm" | "fallback";
    data: BrandPlan;
}

interface IdeaUnderstandingApiResponse {
    module: "idea_understanding";
    status: "ok";
    data: {
        problem_statement: string;
        target_customer_pakistan: string;
        budget_band_pkr: string;
        brand_direction_summary: string;
        missing_info_questions: string[];
        confidence_score: number;
    };
}

const BACKEND_BASE_URL =
    process.env.NEXT_PUBLIC_BACKEND_URL?.replace(/\/$/, "") || "http://localhost:8000";
const ALLOW_LOCAL_FALLBACK = process.env.NEXT_PUBLIC_ALLOW_LOCAL_FALLBACK === "true";

async function fetchFullPlan(formData: BrandFormData): Promise<BrandPlan> {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 90000);

    try {
        const response = await fetch(`${BACKEND_BASE_URL}/v1/plan/generate`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                idea: `Launch a ${formData.style || "modern"} ${formData.category} brand in ${
                    formData.city || "Pakistan"
                } with budget ${formData.budget} PKR`,
                category: formData.category,
                city: formData.city,
                target_audience: formData.targetAudience,
                style: formData.style,
                budget_pkr: formData.budget,
                business_model: formData.businessModel,
            }),
            signal: controller.signal,
        });

        if (!response.ok) {
            const bodyText = await response.text();
            throw new Error(`Backend error ${response.status}: ${bodyText.slice(0, 240)}`);
        }

        const json = (await response.json()) as PlanApiResponse;
        if (!json?.data) {
            throw new Error("Backend returned invalid plan payload");
        }

        return json.data;
    } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
            throw new Error("Plan generation timed out. Please try again in 1-2 minutes.");
        }

        if (error instanceof Error) {
            throw error;
        }

        throw new Error("Unable to connect to backend plan service");
    } finally {
        clearTimeout(timeout);
    }
}

async function fetchIdeaUnderstanding(
    formData: BrandFormData
): Promise<IdeaUnderstandingApiResponse["data"] | null> {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);

    try {
        const response = await fetch(`${BACKEND_BASE_URL}/v1/idea/understand`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                idea: `Launch a ${formData.style || "modern"} ${formData.category} brand in ${
                    formData.city || "Pakistan"
                } with budget ${formData.budget} PKR`,
                category: formData.category,
                city: formData.city,
                target_audience: formData.targetAudience,
                style: formData.style,
                budget_pkr: formData.budget,
                business_model: formData.businessModel,
            }),
            signal: controller.signal,
        });

        if (!response.ok) {
            return null;
        }

        const json = (await response.json()) as IdeaUnderstandingApiResponse;
        return json?.data ?? null;
    } catch {
        return null;
    } finally {
        clearTimeout(timeout);
    }
}

export async function generateBrandPlan(formData: BrandFormData): Promise<BrandPlan> {
    try {
        const backendPlan = await fetchFullPlan(formData);
        return backendPlan;
    } catch (error) {
        if (!ALLOW_LOCAL_FALLBACK) {
            if (error instanceof Error) {
                throw error;
            }
            throw new Error("Backend plan generation failed. Check FastAPI server and frontend backend URL.");
        }
    }

    const ideaModule = await fetchIdeaUnderstanding(formData);

    const ideaCustomerPrimary =
        formData.targetAudience === "Gen Z"
            ? "Gen Z Trendsetters"
            : formData.targetAudience === "Luxury Seekers"
                ? "Affluent Professionals"
                : "Value-Conscious Families";

    const ideaCustomerDescription =
        ideaModule?.target_customer_pakistan ||
        `High-engagement ${formData.city || "Pakistan"}-based consumers seeking quality ${formData.category.toLowerCase()} products at competitive prices.`;

    const mockPlan: BrandPlan = {
        market_research: {
            target_audience: [
                {
                    name: ideaCustomerPrimary,
                    description: ideaCustomerDescription,
                },
                {
                    name: "Social Media Shoppers",
                    description: "Instagram and TikTok-first buyers who discover brands through influencer marketing and viral content.",
                },
            ],
            competitor_analysis: [
                { name: "Khaadi", positioning: "Heritage Premium" },
                { name: "Sapphire", positioning: "Modern Lifestyle" },
                { name: "J.", positioning: "Affordable Chic" },
            ],
            market_size: ideaModule ? ideaModule.budget_band_pkr : "PKR 2.4 Trillion",
            growth_rate: ideaModule ? `${Math.round(ideaModule.confidence_score * 100)}% confidence` : "18% YoY",
            key_trends: [
                ...(ideaModule
                    ? [ideaModule.brand_direction_summary, `Core challenge: ${ideaModule.problem_statement}`]
                    : []),
                "Mobile-first shopping (78% of orders via smartphone)",
                "Sustainability & ethical sourcing gaining traction",
                `Strong demand in ${formData.city || "major cities"} for local luxury brands`,
                "Influencer-led discovery outperforms traditional ads",
            ],
        },
        brand_names: [
            {
                name: "Zohoor",
                tagline: "Where Heritage Meets Modernity",
                reason: "Arabic for 'blooming flowers' — evokes beauty and growth, resonates with Pakistani aesthetics.",
            },
            {
                name: "NoorCraft",
                tagline: "Crafted with Light",
                reason: "Combines Urdu 'noor' (light) with 'craft' — premium feel, easy to remember across cultures.",
            },
            {
                name: `${formData.city?.split("")[0] || "P"}ure Label`,
                tagline: "Authentically You",
                reason: "Clean, modern, and scalable across product lines. Signals quality and transparency.",
            },
        ],
        brand_identity: {
            core_mission: `To empower Pakistani entrepreneurs in ${formData.city || "Pakistan"} to build world-class ${formData.category.toLowerCase()} brands that celebrate local culture while competing globally.`,
            personality_traits: [
                { trait: "Professional", score: 85 },
                { trait: "Approachable", score: 70 },
                { trait: "Innovative", score: 92 },
                { trait: "Trustworthy", score: 78 },
            ],
            primary_palette: ["#4F46E5", "#EC4899", "#10B981"],
            typography: "Inter Tight / Manrope",
        },
        pricing_strategy: {
            recommended_price_range: `PKR ${Math.round(formData.budget * 0.1).toLocaleString()} – ${Math.round(formData.budget * 0.4).toLocaleString()}`,
            pricing_model: formData.businessModel === "Online" ? "DTC + Marketplace" : "Retail + Wholesale",
            margin_estimate: "45–60%",
            tips: [
                "Use psychological pricing (e.g., PKR 1,499 instead of 1,500)",
                "Offer bundle deals to increase average order value",
                "Introduce premium tier to justify higher price points",
                "Seasonal promotions aligned with Eid, back-to-school",
            ],
        },
        selling_guide: {
            channels: [
                { name: "Instagram Shop", priority: "High", description: "Primary discovery & conversion channel for Pakistani shoppers" },
                { name: "Daraz.pk", priority: "High", description: "Largest e-commerce marketplace in Pakistan, massive reach" },
                { name: "WhatsApp Business", priority: "Medium", description: "Direct relationship building and repeat orders" },
                { name: "TikTok Shop", priority: "Medium", description: "Explosive growth, ideal for Gen Z audiences" },
            ],
            sales_tips: [
                "Respond to DMs within 2 hours — Pakistani buyers expect fast communication",
                "Use Cash-on-Delivery as a payment option (60% preference)",
                "Partner with micro-influencers (10k–100k followers) for authenticity",
                "Run limited-time flash sales to create urgency",
            ],
        },
        website_content: {
            hero_headline: `${formData.style || "Premium"} ${formData.category} — Made for Pakistan`,
            hero_subheadline: `Discover our curated collection designed for the modern ${formData.city || "Pakistani"} lifestyle. Quality you can feel, prices that make sense.`,
            about_section: `Born in ${formData.city || "Pakistan"}, built for the world. We believe every Pakistani deserves access to premium ${formData.category.toLowerCase()} that tells their story. Our products blend local craftsmanship with contemporary design.`,
            cta_text: "Shop the Collection →",
        },
        social_plan: {
            platforms: [
                { name: "Instagram", frequency: "Daily", content_type: "Product photos, reels, stories" },
                { name: "TikTok", frequency: "3x/week", content_type: "Behind-the-scenes, tutorials, trends" },
                { name: "Facebook", frequency: "4x/week", content_type: "Community posts, ads, live sessions" },
                { name: "Pinterest", frequency: "Weekly", content_type: "Mood boards, lookbooks, inspiration" },
            ],
            hashtags: [
                `#${formData.category.replace(/\s/g, "")}Pakistan`,
                `#Made${formData.city || "InPK"}`,
                "#PakistaniFashion",
                "#LocalBrand",
                "#ShopPakistan",
            ],
            content_ideas: [
                "Behind-the-scenes: 'How we make our products'",
                "Customer transformation stories / testimonials",
                `'${formData.city || "Pakistan"} entrepreneur' day-in-the-life reel`,
                "Unboxing experience showcase",
                "Before & after styling lookbook",
            ],
        },
        execution_plan: {
            total_timeline: "12 weeks to launch",
            phases: [
                {
                    phase: "Foundation",
                    duration: "Weeks 1–2",
                    tasks: ideaModule?.missing_info_questions?.length
                        ? ideaModule.missing_info_questions.slice(0, 4)
                        : [
                            "Register business name & domain",
                            "Set up social media profiles",
                            "Design logo & brand kit",
                            "Source initial product inventory",
                        ],
                },
                {
                    phase: "Build",
                    duration: "Weeks 3–6",
                    tasks: [
                        "Launch Shopify or WooCommerce store",
                        "Create product photography",
                        "Set up payment gateway & COD",
                        "Build email list with pre-launch offer",
                    ],
                },
                {
                    phase: "Launch",
                    duration: "Weeks 7–10",
                    tasks: [
                        "Go live with full marketing campaign",
                        "Partner with 3 micro-influencers",
                        "Run Instagram & Facebook ads",
                        "List on Daraz.pk marketplace",
                    ],
                },
                {
                    phase: "Scale",
                    duration: "Weeks 11–12+",
                    tasks: [
                        "Analyze first sale data",
                        "Double down on best-performing channel",
                        "Introduce new product variants",
                        "Explore wholesale opportunities",
                    ],
                },
            ],
            budget_breakdown: [
                { item: "Product/Inventory", percentage: 40, amount: Math.round(formData.budget * 0.4) },
                { item: "Marketing & Ads", percentage: 25, amount: Math.round(formData.budget * 0.25) },
                { item: "Website & Tech", percentage: 15, amount: Math.round(formData.budget * 0.15) },
                { item: "Branding & Design", percentage: 12, amount: Math.round(formData.budget * 0.12) },
                { item: "Operations", percentage: 8, amount: Math.round(formData.budget * 0.08) },
            ],
        },
    };

    return mockPlan;
}
