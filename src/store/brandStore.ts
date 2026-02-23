import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface BrandFormData {
    category: string;
    city: string;
    targetAudience: string;
    budget: number;
    style: string;
    businessModel: string;
}

export interface BrandPlan {
    market_research: {
        target_audience: Array<{ name: string; description: string }>;
        competitor_analysis: Array<{ name: string; positioning: string }>;
        market_size: string;
        growth_rate: string;
        key_trends: string[];
    };
    brand_names: Array<{ name: string; tagline: string; reason: string }>;
    brand_identity: {
        core_mission: string;
        personality_traits: Array<{ trait: string; score: number }>;
        primary_palette: string[];
        typography: string;
    };
    pricing_strategy: {
        recommended_price_range: string;
        pricing_model: string;
        margin_estimate: string;
        tips: string[];
    };
    selling_guide: {
        channels: Array<{ name: string; priority: string; description: string }>;
        sales_tips: string[];
    };
    website_content: {
        hero_headline: string;
        hero_subheadline: string;
        about_section: string;
        cta_text: string;
    };
    social_plan: {
        platforms: Array<{ name: string; frequency: string; content_type: string }>;
        hashtags: string[];
        content_ideas: string[];
    };
    execution_plan: {
        phases: Array<{ phase: string; duration: string; tasks: string[] }>;
        total_timeline: string;
        budget_breakdown: Array<{ item: string; percentage: number; amount: number }>;
    };
}

interface BrandStore {
    formData: BrandFormData;
    plan: BrandPlan | null;
    isLoading: boolean;
    activeSection: string;
    darkMode: boolean;
    language: "en" | "ur";
    currentStep: number;
    setFormData: (data: Partial<BrandFormData>) => void;
    setPlan: (plan: BrandPlan) => void;
    setLoading: (loading: boolean) => void;
    setActiveSection: (section: string) => void;
    toggleDarkMode: () => void;
    toggleLanguage: () => void;
    setStep: (step: number) => void;
    reset: () => void;
}

const defaultFormData: BrandFormData = {
    category: "",
    city: "",
    targetAudience: "",
    budget: 50000,
    style: "",
    businessModel: "Online",
};

export const useBrandStore = create<BrandStore>()(
    persist(
        (set) => ({
            formData: defaultFormData,
            plan: null,
            isLoading: false,
            activeSection: "market_research",
            darkMode: false,
            language: "en",
            currentStep: 1,
            setFormData: (data) =>
                set((state) => ({ formData: { ...state.formData, ...data } })),
            setPlan: (plan) => set({ plan }),
            setLoading: (loading) => set({ isLoading: loading }),
            setActiveSection: (section) => set({ activeSection: section }),
            toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
            toggleLanguage: () =>
                set((state) => ({ language: state.language === "en" ? "ur" : "en" })),
            setStep: (step) => set({ currentStep: step }),
            reset: () =>
                set({ formData: defaultFormData, plan: null, currentStep: 1 }),
        }),
        {
            name: "brandforge-store",
            partialize: (state) => ({
                plan: state.plan,
                darkMode: state.darkMode,
                language: state.language,
            }),
        }
    )
);
