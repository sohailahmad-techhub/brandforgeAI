"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { MapPin, Users, Zap, ChevronRight, ChevronLeft, Sparkles, Palette, Store, Globe } from "lucide-react";
import { useBrandStore } from "@/store/brandStore";
import { generateBrandPlan } from "@/services/apiService";
import toast from "react-hot-toast";
import { formatPKR } from "@/lib/utils";

const brandCategories = [
    "Clothing & Fashion", "Jewellery & Accessories", "Cosmetics & Beauty",
    "Food & Beverages", "Handmade & Crafts", "Electronics & Tech",
    "Home Decor", "Fitness & Wellness", "Education & Coaching", "Other",
];

const targetAudiences = [
    { label: "Gen Z", sublabel: "TRENDY & FAST", icon: "⚡" },
    { label: "Luxury Seekers", sublabel: "PREMIUM & ELITE", icon: "💎" },
    { label: "Budget Conscious", sublabel: "VALUE & SAVINGS", icon: "💰" },
    { label: "Families", sublabel: "PRACTICAL & SAFE", icon: "🏠" },
    { label: "Professionals", sublabel: "QUALITY & EFFICIENCY", icon: "💼" },
    { label: "Students", sublabel: "AFFORDABLE & COOL", icon: "🎓" },
];

const styleOptions = [
    {
        id: "Modern",
        label: "Modern",
        desc: "Bold gradients, sleek shapes, and high-tech energy.",
        icon: "✦",
        color: "from-indigo-400 to-purple-500",
    },
    {
        id: "Traditional",
        label: "Traditional",
        desc: "Classic typography, serif fonts, and timeless appeal.",
        icon: "◈",
        color: "from-amber-300 to-orange-400",
    },
    {
        id: "Minimalist",
        label: "Minimalist",
        desc: "Clean lines, white space, and simple palettes.",
        icon: "▪",
        color: "from-slate-300 to-blue-300",
    },
];

const reviews = ["", "The Foundations", "Refine Identity", "Ready to Launch!"];
const progressPercent = [0, 33, 66, 100];

function LoadingScreen() {
    const messages = [
        "AI is researching your city…",
        "Analyzing market competition…",
        "Building your brand identity…",
        "Crafting pricing strategy…",
        "Writing your launch plan…",
    ];
    const [msgIndex, setMsgIndex] = useState(0);

    useState(() => {
        const interval = setInterval(() => {
            setMsgIndex((i) => (i + 1) % messages.length);
        }, 1500);
        return () => clearInterval(interval);
    });

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-[#0F0F1A] px-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
            >
                <div className="w-20 h-20 mx-auto mb-8 rounded-3xl bg-gradient-to-br from-indigo-600 to-pink-500 flex items-center justify-center shadow-2xl shadow-indigo-500/30">
                    <Sparkles className="w-10 h-10 text-white animate-spin" style={{ animationDuration: "3s" }} />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                    AI is Building Your Brand Plan
                </h2>
                <AnimatePresence mode="wait">
                    <motion.p
                        key={msgIndex}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="text-indigo-600 dark:text-indigo-400 font-medium mb-8"
                    >
                        {messages[msgIndex]}
                    </motion.p>
                </AnimatePresence>
                <div className="flex justify-center gap-2">
                    {[0, 1, 2].map((i) => (
                        <div
                            key={i}
                            className="typing-dot w-3 h-3 rounded-full bg-gradient-to-br from-indigo-500 to-pink-500"
                        />
                    ))}
                </div>
            </motion.div>
        </div>
    );
}

export default function CreatePage() {
    const router = useRouter();
    const { formData, setFormData, setPlan, setLoading, isLoading, language } = useBrandStore();
    const [step, setStep] = useState(1);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const validateStep1 = () => {
        const e: Record<string, string> = {};
        if (!formData.category) e.category = "Please select a brand category";
        if (!formData.city.trim()) e.city = "Please enter your city";
        if (!formData.targetAudience) e.audience = "Please select a target audience";
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const validateStep2 = () => {
        const e: Record<string, string> = {};
        if (!formData.style) e.style = "Please select a visual style";
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const handleNext = () => {
        if (step === 1 && !validateStep1()) return;
        if (step === 2 && !validateStep2()) return;
        setStep((s) => s + 1);
        setErrors({});
    };

    const handleBack = () => {
        setStep((s) => s - 1);
        setErrors({});
    };

    const handleSubmit = async () => {
        setLoading(true);
        try {
            const plan = await generateBrandPlan(formData);
            setPlan(plan);
            toast.success("Brand plan generated successfully!");
            router.push("/dashboard");
        } catch (error) {
            const message = error instanceof Error ? error.message : "Something went wrong. Please try again.";
            toast.error(message);
        } finally {
            setLoading(false);
        }
    };

    if (isLoading) return <LoadingScreen />;

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-[#0F0F1A] pt-16">
            {/* Progress Header */}
            <div className="bg-white dark:bg-[#0F0F1A] border-b border-gray-100 dark:border-white/5 py-6 px-4">
                <div className="max-w-2xl mx-auto">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest mb-1">
                                STEP {step} OF 3
                            </p>
                            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                                {reviews[step]}
                            </h1>
                        </div>
                        <div className="text-right">
                            <div className="text-3xl font-black text-gray-900 dark:text-white">{progressPercent[step]}%</div>
                            <div className="text-xs text-gray-400">Progress</div>
                        </div>
                    </div>
                    {/* Progress bar */}
                    <div className="w-full h-2 bg-gray-100 dark:bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-pink-500"
                            initial={{ width: 0 }}
                            animate={{ width: `${progressPercent[step]}%` }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                        />
                    </div>
                </div>
            </div>

            {/* Form Area */}
            <div className="max-w-2xl mx-auto px-4 py-10">
                <AnimatePresence mode="wait">
                    {step === 1 && (
                        <motion.div
                            key="step1"
                            initial={{ opacity: 0, x: 40 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -40 }}
                            transition={{ duration: 0.35 }}
                            className="bg-white dark:bg-[#1A1A2E] rounded-3xl border border-gray-100 dark:border-white/5 shadow-xl p-8"
                        >
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">Brand Creation Wizard</h2>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">
                                Let's define the core identity of your new venture. This helps our AI localize your brand for the Pakistani market.
                            </p>

                            {/* Category */}
                            <div className="mb-6">
                                <label className="flex items-center gap-2 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-2">
                                    <Zap className="w-3.5 h-3.5 text-indigo-500" /> WHAT ARE YOU BUILDING?
                                </label>
                                <select
                                    value={formData.category}
                                    onChange={(e) => setFormData({ category: e.target.value })}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#1E1E35] text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 transition-all appearance-none"
                                >
                                    <option value="">Select brand category</option>
                                    {brandCategories.map((c) => (
                                        <option key={c} value={c}>{c}</option>
                                    ))}
                                </select>
                                {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category}</p>}
                            </div>

                            {/* City */}
                            <div className="mb-6">
                                <label className="flex items-center gap-2 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-2">
                                    <MapPin className="w-3.5 h-3.5 text-pink-500" /> WHERE IS YOUR BASE?
                                </label>
                                <input
                                    type="text"
                                    value={formData.city}
                                    onChange={(e) => setFormData({ city: e.target.value })}
                                    placeholder="Enter city (e.g. Lahore, Karachi, Islamabad)"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#1E1E35] text-gray-900 dark:text-white text-sm placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 transition-all"
                                />
                                {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                            </div>

                            {/* Target Audience */}
                            <div className="mb-8">
                                <label className="flex items-center gap-2 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-3">
                                    <Users className="w-3.5 h-3.5 text-indigo-500" /> WHO ARE YOU SELLING TO?
                                </label>
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                    {targetAudiences.map((aud) => (
                                        <button
                                            key={aud.label}
                                            onClick={() => setFormData({ targetAudience: aud.label })}
                                            className={`p-3 rounded-xl border text-left transition-all ${formData.targetAudience === aud.label
                                                ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-500/20"
                                                : "border-gray-200 dark:border-white/10 hover:border-indigo-300 dark:hover:border-indigo-500/50"
                                                }`}
                                        >
                                            <div className="text-xl mb-1">{aud.icon}</div>
                                            <div className="text-xs font-bold text-gray-900 dark:text-white">{aud.label}</div>
                                            <div className="text-xs text-gray-400 font-medium">{aud.sublabel}</div>
                                        </button>
                                    ))}
                                </div>
                                {errors.audience && <p className="text-red-500 text-xs mt-1">{errors.audience}</p>}
                            </div>

                            {/* Navigation */}
                            <div className="flex items-center justify-between">
                                <button onClick={() => router.push("/")} className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors">
                                    <ChevronLeft className="w-4 h-4" /> Cancel Wizard
                                </button>
                                <button onClick={handleNext} className="gradient-btn px-6 py-3 rounded-xl font-semibold text-sm flex items-center gap-2 shadow-lg">
                                    CONTINUE TO STEP 2 <ChevronRight className="w-4 h-4" />
                                </button>
                            </div>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div
                            key="step2"
                            initial={{ opacity: 0, x: 40 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -40 }}
                            transition={{ duration: 0.35 }}
                            className="bg-white dark:bg-[#1A1A2E] rounded-3xl border border-gray-100 dark:border-white/5 shadow-xl p-8"
                        >
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">Refine Your Brand Identity</h2>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">
                                These choices shape the AI's creative direction for your brand assets.
                            </p>

                            {/* Budget Slider */}
                            <div className="mb-8">
                                <label className="flex items-center gap-2 text-base font-bold text-gray-900 dark:text-white mb-4">
                                    <span className="w-7 h-7 rounded-lg bg-indigo-100 dark:bg-indigo-500/20 flex items-center justify-center text-sm">💰</span>
                                    Estimated Investment
                                </label>
                                <div className="bg-gray-50 dark:bg-white/5 rounded-2xl p-5">
                                    <div className="flex justify-between items-center mb-3">
                                        <span className="text-sm text-gray-600 dark:text-gray-400">Monthly Budget Range (PKR)</span>
                                        <span className="text-lg font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/20 px-3 py-1 rounded-lg">
                                            {formatPKR(formData.budget)}
                                        </span>
                                    </div>
                                    <input
                                        type="range"
                                        min={5000}
                                        max={500000}
                                        step={5000}
                                        value={formData.budget}
                                        onChange={(e) => setFormData({ budget: Number(e.target.value) })}
                                        className="w-full"
                                    />
                                    <div className="flex justify-between text-xs text-gray-400 mt-1">
                                        <span>0 PKR</span>
                                        <span>500,000 PKR</span>
                                    </div>
                                </div>
                            </div>

                            {/* Visual Direction */}
                            <div className="mb-8">
                                <label className="flex items-center gap-2 text-base font-bold text-gray-900 dark:text-white mb-4">
                                    <span className="w-7 h-7 rounded-lg bg-pink-100 dark:bg-pink-500/20 flex items-center justify-center text-sm">🎨</span>
                                    Visual Direction
                                </label>
                                <div className="grid grid-cols-3 gap-4">
                                    {styleOptions.map((s) => (
                                        <button
                                            key={s.id}
                                            onClick={() => setFormData({ style: s.id })}
                                            className={`rounded-2xl border-2 overflow-hidden transition-all text-left ${formData.style === s.id
                                                ? "border-indigo-500 shadow-lg shadow-indigo-500/20"
                                                : "border-gray-200 dark:border-white/10 hover:border-indigo-300"
                                                }`}
                                        >
                                            <div className={`h-20 bg-gradient-to-br ${s.color} flex items-center justify-center text-3xl text-white`}>
                                                {s.icon}
                                            </div>
                                            <div className="p-3">
                                                <div className="text-sm font-bold text-gray-900 dark:text-white">{s.label}</div>
                                                <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{s.desc}</div>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                                {errors.style && <p className="text-red-500 text-xs mt-1">{errors.style}</p>}
                            </div>

                            {/* Business Model */}
                            <div className="mb-8">
                                <label className="flex items-center gap-2 text-base font-bold text-gray-900 dark:text-white mb-4">
                                    <span className="w-7 h-7 rounded-lg bg-emerald-100 dark:bg-emerald-500/20 flex items-center justify-center text-sm">🏪</span>
                                    Operational Model
                                </label>
                                <div className="flex gap-3">
                                    {[{ label: "Online Store", icon: Globe, value: "Online" }, { label: "Physical Outlet", icon: Store, value: "Physical" }].map((opt) => (
                                        <button
                                            key={opt.value}
                                            onClick={() => setFormData({ businessModel: opt.value })}
                                            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 font-medium text-sm transition-all ${formData.businessModel === opt.value
                                                ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300"
                                                : "border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-400 hover:border-indigo-300"
                                                }`}
                                        >
                                            <opt.icon className="w-4 h-4" />
                                            {opt.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Navigation */}
                            <div className="flex items-center justify-between">
                                <button onClick={handleBack} className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                                    <ChevronLeft className="w-4 h-4" /> Back
                                </button>
                                <button onClick={handleNext} className="gradient-btn px-6 py-3 rounded-xl font-semibold text-sm flex items-center gap-2 shadow-lg">
                                    Review Brand Strategy <ChevronRight className="w-4 h-4" />
                                </button>
                            </div>
                        </motion.div>
                    )}

                    {step === 3 && (
                        <motion.div
                            key="step3"
                            initial={{ opacity: 0, x: 40 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -40 }}
                            transition={{ duration: 0.35 }}
                            className="bg-white dark:bg-[#1A1A2E] rounded-3xl border border-gray-100 dark:border-white/5 shadow-xl p-8"
                        >
                            <div className="text-center mb-8">
                                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center shadow-xl">
                                    <Sparkles className="w-8 h-8 text-white" />
                                </div>
                                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Ready to Launch!</h2>
                                <p className="text-gray-500 dark:text-gray-400 text-sm">Review your inputs and generate your AI brand plan.</p>
                            </div>

                            {/* Summary */}
                            <div className="space-y-3 mb-8">
                                {[
                                    { label: "Category", value: formData.category, icon: "📦" },
                                    { label: "City", value: formData.city, icon: "📍" },
                                    { label: "Target Audience", value: formData.targetAudience, icon: "👥" },
                                    { label: "Budget", value: formatPKR(formData.budget) + "/month", icon: "💰" },
                                    { label: "Visual Style", value: formData.style, icon: "🎨" },
                                    { label: "Business Model", value: formData.businessModel, icon: "🏪" },
                                ].map((item) => (
                                    <div key={item.label} className="flex items-center justify-between p-4 rounded-xl bg-gray-50 dark:bg-white/5">
                                        <span className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2">
                                            <span>{item.icon}</span> {item.label}
                                        </span>
                                        <span className="text-sm font-semibold text-gray-900 dark:text-white">{item.value}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="flex items-center justify-between">
                                <button onClick={handleBack} className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-50 transition-colors">
                                    <ChevronLeft className="w-4 h-4" /> Back
                                </button>
                                <button
                                    onClick={handleSubmit}
                                    className="gradient-btn px-8 py-3 rounded-xl font-bold text-base flex items-center gap-2 shadow-xl"
                                >
                                    <Sparkles className="w-4 h-4" />
                                    Generate My Brand Plan
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Pro tip */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="mt-6 flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-500/20"
                >
                    <span className="text-indigo-500">💡</span>
                    <p className="text-xs text-indigo-600 dark:text-indigo-400">
                        Pro Tip: Localizing your city helps our AI suggest nearby logistics partners.
                    </p>
                </motion.div>
            </div>
        </div>
    );
}
