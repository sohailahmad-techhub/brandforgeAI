"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { useBrandStore } from "@/store/brandStore";

export default function CTASection() {
    const { language } = useBrandStore();

    return (
        <section id="pricing" className="py-24 bg-white dark:bg-[#0F0F1A]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-12 md:p-16 text-center"
                >
                    {/* Background circles */}
                    <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/10 blur-2xl" />
                    <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-white/10 blur-2xl" />

                    <div className="relative z-10">
                        <motion.span
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="inline-block px-4 py-1.5 rounded-full bg-white/20 text-white text-sm font-semibold mb-6"
                        >
                            {language === "en" ? "🇵🇰 Built for Pakistan" : "🇵🇰 پاکستان کے لیے بنایا گیا"}
                        </motion.span>

                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight"
                        >
                            {language === "en" ? (
                                <>
                                    Ready to lead the<br />
                                    <span className="text-yellow-300">Pakistani market?</span>
                                </>
                            ) : (
                                <>
                                    پاکستانی مارکیٹ کی<br />
                                    <span className="text-yellow-300">رہنمائی کے لیے تیار ہیں؟</span>
                                </>
                            )}
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.15 }}
                            className="text-white/80 text-lg mb-10 max-w-xl mx-auto"
                        >
                            {language === "en"
                                ? "Join 500+ successful brands that launched their journey with BrandForge AI. Start today for free."
                                : "500 سے زیادہ کامیاب برانڈز میں شامل ہوں جنہوں نے BrandForge AI کے ساتھ اپنا سفر شروع کیا۔ آج مفت شروع کریں۔"}
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="flex flex-col sm:flex-row items-center justify-center gap-4"
                        >
                            <Link
                                href="/create"
                                className="px-8 py-4 rounded-2xl bg-white text-indigo-700 font-bold text-base flex items-center gap-2 hover:bg-gray-50 transition-all shadow-xl hover:shadow-2xl hover:scale-105"
                            >
                                {language === "en" ? "Get Started Now" : "ابھی شروع کریں"}
                                <ArrowRight className="w-5 h-5" />
                            </Link>

                            <button className="px-8 py-4 rounded-2xl border-2 border-white/30 text-white font-semibold text-base flex items-center gap-2 hover:bg-white/10 transition-all">
                                <MessageCircle className="w-5 h-5" />
                                {language === "en" ? "Talk to an Expert" : "ماہر سے بات کریں"}
                            </button>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
