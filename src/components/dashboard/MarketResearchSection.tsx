"use client";

import { motion } from "framer-motion";
import { Copy, RefreshCw, Users, BarChart2, TrendingUp, Globe } from "lucide-react";
import { useBrandStore } from "@/store/brandStore";
import toast from "react-hot-toast";
import { cn } from "@/lib/utils";

function SectionHeader({ title, icon: Icon, onCopy, onRegenerate }: {
    title: string; icon: React.ComponentType<{ className?: string }>;
    onCopy: () => void; onRegenerate: () => void;
}) {
    return (
        <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-500/20 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                </div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">{title}</h2>
            </div>
            <div className="flex items-center gap-2">
                <button onClick={onCopy} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-white/10 text-xs font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                    <Copy className="w-3.5 h-3.5" />
                </button>
                <button onClick={onRegenerate} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-white/10 text-xs font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                    <RefreshCw className="w-3.5 h-3.5" /> Regenerate
                </button>
            </div>
        </div>
    );
}

export default function MarketResearchSection() {
    const { plan } = useBrandStore();
    const data = plan?.market_research;

    const handleCopy = () => {
        if (!data) return;
        navigator.clipboard.writeText(JSON.stringify(data, null, 2));
        toast.success("Market research data copied!");
    };

    const handleRegenerate = () => {
        toast("Regenerating section…", { icon: "🔄" });
    };

    if (!data) return null;

    return (
        <div>
            <SectionHeader
                title="Market Research"
                icon={BarChart2}
                onCopy={handleCopy}
                onRegenerate={handleRegenerate}
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
                {/* Target Audience */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white dark:bg-[#1A1A2E] rounded-2xl border border-gray-100 dark:border-white/5 p-6"
                >
                    <p className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-4 flex items-center gap-2">
                        <Users className="w-3.5 h-3.5" /> TARGET AUDIENCE
                    </p>
                    <div className="space-y-4">
                        {data.target_audience.map((aud, i) => (
                            <div key={i} className="flex items-start gap-3">
                                <div className={cn(
                                    "w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0",
                                    i === 0 ? "bg-indigo-500" : "bg-pink-500"
                                )}>
                                    {aud.name[0]}
                                </div>
                                <div>
                                    <div className="font-semibold text-sm text-gray-900 dark:text-white">{aud.name}</div>
                                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 leading-relaxed">{aud.description}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Competitor Analysis */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-white dark:bg-[#1A1A2E] rounded-2xl border border-gray-100 dark:border-white/5 p-6"
                >
                    <p className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-4 flex items-center gap-2">
                        <BarChart2 className="w-3.5 h-3.5" /> COMPETITOR ANALYSIS
                    </p>
                    <div className="space-y-3">
                        {data.competitor_analysis.map((comp, i) => (
                            <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 dark:border-white/5 last:border-0">
                                <span className="font-medium text-sm text-gray-900 dark:text-white">{comp.name}</span>
                                <span className="text-xs px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 font-medium">
                                    {comp.positioning}
                                </span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                {[
                    { label: "Market Size", value: data.market_size, icon: Globe, color: "from-indigo-500 to-purple-500" },
                    { label: "Annual Growth Rate", value: data.growth_rate, icon: TrendingUp, color: "from-pink-500 to-rose-500" },
                ].map((stat) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 }}
                        className="bg-white dark:bg-[#1A1A2E] rounded-2xl border border-gray-100 dark:border-white/5 p-5 flex items-center gap-4"
                    >
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                            <stat.icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <div className="text-2xl font-black text-gray-900 dark:text-white">{stat.value}</div>
                            <div className="text-xs text-gray-500 dark:text-gray-400">{stat.label}</div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Key Trends */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white dark:bg-[#1A1A2E] rounded-2xl border border-gray-100 dark:border-white/5 p-6"
            >
                <p className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-4">KEY MARKET TRENDS</p>
                <div className="space-y-3">
                    {data.key_trends.map((trend, i) => (
                        <div key={i} className="flex items-center gap-3">
                            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
                                {i + 1}
                            </div>
                            <p className="text-sm text-gray-700 dark:text-gray-300">{trend}</p>
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
}
