"use client";

import { motion } from "framer-motion";
import { Lightbulb, Search, Rocket } from "lucide-react";
import { useBrandStore } from "@/store/brandStore";

const steps = [
    {
        icon: Lightbulb,
        number: "01",
        title: { en: "Enter Idea", ur: "خیال درج کریں" },
        description: {
            en: "Describe your idea or product concept to our AI. We'll handle the initial brainstorm.",
            ur: "اپنا خیال یا پروڈکٹ کا تصور ہمارے AI کو بتائیں۔ ہم ابتدائی برین اسٹارم سنبھالیں گے۔",
        },
        color: "from-violet-500 to-indigo-500",
        bg: "from-violet-50 to-indigo-50 dark:from-violet-900/20 dark:to-indigo-900/20",
    },
    {
        icon: Search,
        number: "02",
        title: { en: "AI Research", ur: "AI ریسرچ" },
        description: {
            en: "Deep dive into local Pakistani market trends, price-sensitive segments, and competition data.",
            ur: "مقامی پاکستانی مارکیٹ کے رجحانات، قیمت کے لحاظ سے حساس طبقات اور مسابقت کے ڈیٹا میں گہرائی میں جائیں۔",
        },
        color: "from-pink-500 to-rose-500",
        bg: "from-pink-50 to-rose-50 dark:from-pink-900/20 dark:to-rose-900/20",
    },
    {
        icon: Rocket,
        number: "03",
        title: { en: "Get Launch Plan", ur: "لانچ پلان حاصل کریں" },
        description: {
            en: "Receive a step-by-step roadmap including local sourcing partners and localized marketing strategies.",
            ur: "مقامی سورسنگ پارٹنرز اور مقامی مارکیٹنگ حکمت عملی سمیت مرحلہ وار روڈ میپ حاصل کریں۔",
        },
        color: "from-emerald-500 to-teal-500",
        bg: "from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20",
    },
];

export default function HowItWorksSection() {
    const { language } = useBrandStore();

    return (
        <section id="how-it-works" className="py-24 bg-white dark:bg-[#0F0F1A]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold bg-indigo-50 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 mb-4">
                        {language === "en" ? "Simple Process" : "آسان عمل"}
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                        {language === "en" ? "How It Works" : "یہ کیسے کام کرتا ہے"}
                    </h2>
                    <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
                        {language === "en"
                            ? "A seamless path from a spark of an idea to a fully functioning local brand."
                            : "ایک خیال کی چنگاری سے لے کر مکمل طور پر کام کرنے والے مقامی برانڈ تک ایک ہموار راستہ۔"}
                    </p>
                </motion.div>

                {/* Steps */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                    {/* Connector line (desktop) */}
                    <div className="hidden md:block absolute top-16 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-indigo-300 via-pink-300 to-emerald-300 dark:from-indigo-700 dark:via-pink-700 dark:to-emerald-700" />

                    {steps.map((step, index) => (
                        <motion.div
                            key={step.number}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.15 }}
                            whileHover={{ y: -6 }}
                            className="relative"
                        >
                            <div className="bg-white dark:bg-[#1A1A2E] rounded-3xl border border-gray-100 dark:border-white/5 p-8 shadow-lg hover:shadow-xl transition-all h-full">
                                {/* Step number */}
                                <div className="flex items-center justify-between mb-6">
                                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${step.bg} flex items-center justify-center border border-white/50 dark:border-white/10`}>
                                        <step.icon className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />
                                    </div>
                                    <span className={`text-5xl font-black bg-gradient-to-br ${step.color} bg-clip-text text-transparent opacity-20`}>
                                        {step.number}
                                    </span>
                                </div>

                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                                    {language === "en" ? step.title.en : step.title.ur}
                                </h3>
                                <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-sm">
                                    {language === "en" ? step.description.en : step.description.ur}
                                </p>

                                {/* Gradient underline */}
                                <div className={`mt-6 h-1 w-12 rounded-full bg-gradient-to-r ${step.color}`} />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
