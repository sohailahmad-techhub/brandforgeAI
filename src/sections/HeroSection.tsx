"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Play, CheckCircle2, TrendingUp, Star } from "lucide-react";
import { useBrandStore } from "@/store/brandStore";

export default function HeroSection() {
    const { language } = useBrandStore();

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-indigo-50/50 to-pink-50/50 dark:from-[#0F0F1A] dark:via-indigo-950/20 dark:to-pink-950/10 pt-16">
            {/* Background blobs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-gradient-to-br from-indigo-400/20 to-purple-400/20 blur-3xl animate-pulse" />
                <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-gradient-to-br from-pink-400/20 to-rose-400/20 blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-indigo-300/5 to-pink-300/5 blur-3xl" />

                {/* Grid pattern */}
                <svg className="absolute inset-0 w-full h-full opacity-[0.02] dark:opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#4F46E5" strokeWidth="1" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-white/10 border border-indigo-100 dark:border-indigo-500/20 shadow-sm mb-8"
                >
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
                        {language === "en"
                            ? "✦ Powered by Pakistan's Best AI Engine"
                            : "✦ پاکستان کے بہترین AI انجن سے چلتا ہے"}
                    </span>
                </motion.div>

                {/* Headline */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.1 }}
                    className="text-4xl sm:text-5xl lg:text-7xl font-bold text-gray-900 dark:text-white leading-tight mb-6"
                >
                    {language === "en" ? (
                        <>
                            Launch your brand in{" "}
                            <span className="gradient-text">Pakistan</span> with AI
                        </>
                    ) : (
                        <>
                            AI کے ساتھ{" "}
                            <span className="gradient-text">پاکستان</span> میں اپنا برانڈ لانچ کریں
                        </>
                    )}
                </motion.h1>

                {/* Subheadline */}
                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed"
                >
                    {language === "en"
                        ? "From market research to supply chain — everything you need to build a successful brand in the local market, powered by intelligent insights."
                        : "مارکیٹ ریسرچ سے سپلائی چین تک — مقامی مارکیٹ میں کامیاب برانڈ بنانے کے لیے ہر چیز، ذہین بصیرت سے چلتی ہے۔"}
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.3 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
                >
                    <Link
                        href="/create"
                        className="gradient-btn px-8 py-4 rounded-2xl font-semibold text-base flex items-center gap-2 shadow-xl shadow-indigo-500/25"
                    >
                        {language === "en" ? "Start Your Brand Journey" : "اپنا برانڈ جرنی شروع کریں"}
                        <ArrowRight className="w-5 h-5" />
                    </Link>

                    <button className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-white dark:bg-white/10 border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-200 font-medium hover:border-indigo-300 hover:text-indigo-600 transition-all shadow-sm group">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Play className="w-3.5 h-3.5 text-white fill-white" />
                        </div>
                        {language === "en" ? "Watch Demo" : "ڈیمو دیکھیں"}
                    </button>
                </motion.div>

                {/* Stats Row */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.4 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-8 mb-16"
                >
                    {[
                        { value: "500+", label: language === "en" ? "Brands Launched" : "برانڈز لانچ ہوئے", icon: TrendingUp },
                        { value: "4.9★", label: language === "en" ? "Rating" : "ریٹنگ", icon: Star },
                        { value: "12", label: language === "en" ? "Cities Covered" : "شہر شامل ہیں", icon: CheckCircle2 },
                    ].map((stat) => (
                        <div key={stat.label} className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-500/20 flex items-center justify-center">
                                <stat.icon className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                            </div>
                            <div className="text-left">
                                <div className="text-xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
                                <div className="text-xs text-gray-500 dark:text-gray-400">{stat.label}</div>
                            </div>
                        </div>
                    ))}
                </motion.div>

                {/* Dashboard Preview Card */}
                <motion.div
                    initial={{ opacity: 0, y: 50, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.9, delay: 0.5 }}
                    className="max-w-4xl mx-auto"
                >
                    <div className="bg-white dark:bg-[#1A1A2E] rounded-3xl shadow-2xl border border-gray-100 dark:border-white/5 p-6 overflow-hidden">
                        {/* Mock browser bar */}
                        <div className="flex items-center gap-2 mb-4">
                            <div className="flex gap-1.5">
                                <div className="w-3 h-3 rounded-full bg-red-400" />
                                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                                <div className="w-3 h-3 rounded-full bg-green-400" />
                            </div>
                            <div className="flex-1 h-7 bg-gray-50 dark:bg-white/5 rounded-lg flex items-center px-3 gap-2">
                                <div className="w-3 h-3 rounded-full bg-green-500" />
                                <span className="text-xs text-gray-400">brandforge.ai/dashboard</span>
                            </div>
                        </div>

                        {/* Mock Dashboard Grid */}
                        <div className="grid grid-cols-3 gap-3">
                            <div className="col-span-1 space-y-2">
                                {["Market Research", "Brand Identity", "Pricing Strategy", "Selling Guide"].map((item, i) => (
                                    <div
                                        key={item}
                                        className={`p-3 rounded-xl text-xs font-medium ${i === 0
                                                ? "bg-indigo-600 text-white"
                                                : "bg-gray-50 dark:bg-white/5 text-gray-600 dark:text-gray-400"
                                            }`}
                                    >
                                        {item}
                                    </div>
                                ))}
                            </div>
                            <div className="col-span-2 space-y-3">
                                <div className="h-24 bg-gradient-to-br from-indigo-50 to-pink-50 dark:from-indigo-900/20 dark:to-pink-900/20 rounded-xl p-4">
                                    <div className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold mb-2">TARGET AUDIENCE</div>
                                    <div className="space-y-1.5">
                                        <div className="h-2.5 bg-indigo-200 dark:bg-indigo-800 rounded-full w-3/4" />
                                        <div className="h-2.5 bg-pink-200 dark:bg-pink-800 rounded-full w-1/2" />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-2">
                                    <div className="h-16 bg-gray-50 dark:bg-white/5 rounded-xl p-3">
                                        <div className="h-2 bg-gray-200 dark:bg-white/10 rounded mb-2 w-2/3" />
                                        <div className="h-2 bg-gray-100 dark:bg-white/5 rounded w-1/2" />
                                    </div>
                                    <div className="h-16 bg-gray-50 dark:bg-white/5 rounded-xl p-3">
                                        <div className="h-2 bg-indigo-200 dark:bg-indigo-800 rounded mb-2 w-3/4" />
                                        <div className="h-2 bg-pink-200 dark:bg-pink-800 rounded w-1/2" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Floating badge */}
                    <motion.div
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -bottom-4 right-8 bg-white dark:bg-[#1A1A2E] border border-gray-100 dark:border-white/10 rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3"
                    >
                        <div className="w-8 h-8 rounded-lg bg-green-100 dark:bg-green-900/40 flex items-center justify-center">
                            <CheckCircle2 className="w-4 h-4 text-green-600" />
                        </div>
                        <div>
                            <div className="text-xs font-semibold text-gray-900 dark:text-white">Plan Generated!</div>
                            <div className="text-xs text-gray-500">PKR 154.2K</div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
