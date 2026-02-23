"use client";

import { motion } from "framer-motion";
import { BarChart2, Package, ShieldCheck, Share2, Fingerprint, LineChart } from "lucide-react";
import { useBrandStore } from "@/store/brandStore";
import Link from "next/link";

const features = [
    {
        icon: BarChart2,
        title: { en: "Market Intelligence", ur: "مارکیٹ انٹیلیجنس" },
        description: {
            en: "Real-time data on local competition, purchasing power, and trending niches in major Pakistani cities.",
            ur: "مقامی مسابقت، قوت خرید، اور پاکستان کے بڑے شہروں میں مقبول خصوصیات پر ریئل ٹائم ڈیٹا۔",
        },
        color: "text-indigo-600 dark:text-indigo-400",
        bg: "bg-indigo-50 dark:bg-indigo-500/20",
    },
    {
        icon: Package,
        title: { en: "Local Sourcing", ur: "مقامی سورسنگ" },
        description: {
            en: "We connect you to verified Pakistani manufacturers in Karachi, Faisalabad, and Sialkot for high-quality production.",
            ur: "ہم آپ کو کراچی، فیصل آباد اور سیالکوٹ میں تصدیق شدہ پاکستانی مینوفیکچررز سے جوڑتے ہیں۔",
        },
        color: "text-pink-600 dark:text-pink-400",
        bg: "bg-pink-50 dark:bg-pink-500/20",
    },
    {
        icon: ShieldCheck,
        title: { en: "Compliance Check", ur: "تعمیل چیک" },
        description: {
            en: "Instantly check requirements for taxation, trade licenses, and legal requirements for e-commerce.",
            ur: "ای کامرس کے لیے ٹیکسیشن، تجارتی لائسنس، اور قانونی تقاضوں کی فوری جانچ کریں۔",
        },
        color: "text-emerald-600 dark:text-emerald-400",
        bg: "bg-emerald-50 dark:bg-emerald-500/20",
    },
    {
        icon: Share2,
        title: { en: "Social Media Automation", ur: "سوشل میڈیا آٹومیشن" },
        description: {
            en: "AI generates content for Instagram and TikTok specifically crafted to resonate with the Pakistani audience.",
            ur: "AI پاکستانی سامعین کے ساتھ گونجنے کے لیے خاص طور پر تیار کردہ Instagram اور TikTok مواد بناتا ہے۔",
        },
        color: "text-violet-600 dark:text-violet-400",
        bg: "bg-violet-50 dark:bg-violet-500/20",
    },
    {
        icon: Fingerprint,
        title: { en: "Brand Identity", ur: "برانڈ آئیڈینٹی" },
        description: {
            en: "Logo, packaging designs, and smart assets designed by AI to compete with top brands for international appeal.",
            ur: "بین الاقوامی کشش کے لیے AI کے ذریعے ڈیزائن کردہ لوگو، پیکیجنگ ڈیزائن اور سمارٹ اثاثے۔",
        },
        color: "text-orange-600 dark:text-orange-400",
        bg: "bg-orange-50 dark:bg-orange-500/20",
    },
    {
        icon: LineChart,
        title: { en: "Scalability Analytics", ur: "اسکیل ایبلٹی تجزیات" },
        description: {
            en: "Track your growth with deep-dive performance metrics including customer acquisition costs in the local market.",
            ur: "مقامی مارکیٹ میں کسٹمر ایکویزیشن اخراجات سمیت گہری کارکردگی میٹرکس کے ساتھ اپنی ترقی کو ٹریک کریں۔",
        },
        color: "text-teal-600 dark:text-teal-400",
        bg: "bg-teal-50 dark:bg-teal-500/20",
    },
];

export default function FeaturesSection() {
    const { language } = useBrandStore();

    return (
        <section id="features" className="py-24 bg-gray-50/50 dark:bg-[#0A0A14]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6"
                >
                    <div>
                        <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold bg-pink-50 dark:bg-pink-500/20 text-pink-600 dark:text-pink-400 mb-4">
                            {language === "en" ? "Feature Suite" : "فیچر سوٹ"}
                        </span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white">
                            {language === "en" ? (
                                <>
                                    Everything you need to{" "}
                                    <span className="gradient-text">scale</span>
                                </>
                            ) : (
                                <>
                                    اسکیل کرنے کے لیے{" "}
                                    <span className="gradient-text">ہر چیز</span>
                                </>
                            )}
                        </h2>
                        <p className="mt-3 text-gray-500 dark:text-gray-400 max-w-xl">
                            {language === "en"
                                ? "Our comprehensive suite of tools designed specifically for the Pakistani ecosystem, removing all friction from your growth journey."
                                : "ہمارا جامع ٹول سوٹ خاص طور پر پاکستانی ایکو سسٹم کے لیے ڈیزائن کیا گیا ہے۔"}
                        </p>
                    </div>
                    <Link
                        href="/#features"
                        className="shrink-0 px-5 py-2.5 rounded-xl border-2 border-indigo-200 dark:border-indigo-500/30 text-indigo-600 dark:text-indigo-400 font-semibold text-sm hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-colors"
                    >
                        {language === "en" ? "View All Features" : "تمام خصوصیات دیکھیں"}
                    </Link>
                </motion.div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.title.en}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -4, transition: { duration: 0.2 } }}
                            className="bg-white dark:bg-[#1A1A2E] rounded-2xl border border-gray-100 dark:border-white/5 p-6 shadow-sm hover:shadow-lg transition-all group"
                        >
                            <div className={`w-12 h-12 rounded-xl ${feature.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                <feature.icon className={`w-6 h-6 ${feature.color}`} />
                            </div>
                            <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2">
                                {language === "en" ? feature.title.en : feature.title.ur}
                            </h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                                {language === "en" ? feature.description.en : feature.description.ur}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
