"use client";

import { motion } from "framer-motion";
import { Copy, RefreshCw, Tag, DollarSign, Percent, Lightbulb } from "lucide-react";
import { useBrandStore } from "@/store/brandStore";
import toast from "react-hot-toast";

function SectionHeader({ title, icon: Icon, onCopy, onRegenerate }: {
    title: string; icon: React.ComponentType<{ className?: string }>;
    onCopy: () => void; onRegenerate: () => void;
}) {
    return (
        <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-500/20 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-violet-600 dark:text-violet-400" />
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

export default function PricingStrategySection() {
    const { plan } = useBrandStore();
    const data = plan?.pricing_strategy;

    const handleCopy = () => {
        if (!data) return;
        navigator.clipboard.writeText(JSON.stringify(data, null, 2));
        toast.success("Pricing strategy copied!");
    };

    const handleRegenerate = () => toast("Regenerating pricing strategy…", { icon: "🔄" });

    if (!data) return null;

    return (
        <div>
            <SectionHeader
                title="Pricing Strategy"
                icon={Tag}
                onCopy={handleCopy}
                onRegenerate={handleRegenerate}
            />

            {/* Key Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
                {[
                    { label: "Recommended Price Range", value: data.recommended_price_range, icon: DollarSign, color: "from-indigo-500 to-purple-500" },
                    { label: "Pricing Model", value: data.pricing_model, icon: Tag, color: "from-pink-500 to-rose-500" },
                    { label: "Target Margin", value: data.margin_estimate, icon: Percent, color: "from-emerald-500 to-teal-500" },
                ].map((metric, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-white dark:bg-[#1A1A2E] rounded-2xl border border-gray-100 dark:border-white/5 p-5"
                    >
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${metric.color} flex items-center justify-center mb-3 shadow-md`}>
                            <metric.icon className="w-5 h-5 text-white" />
                        </div>
                        <div className="text-lg font-bold text-gray-900 dark:text-white">{metric.value}</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{metric.label}</div>
                    </motion.div>
                ))}
            </div>

            {/* Pricing Tips */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white dark:bg-[#1A1A2E] rounded-2xl border border-gray-100 dark:border-white/5 p-6"
            >
                <div className="flex items-center gap-2 mb-4">
                    <Lightbulb className="w-4 h-4 text-yellow-500" />
                    <p className="text-xs font-bold tracking-widest text-gray-400 uppercase">PRICING TIPS</p>
                </div>
                <div className="space-y-3">
                    {data.tips.map((tip, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.35 + i * 0.08 }}
                            className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-white/5 transition-colors group"
                        >
                            <div className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-500/20 flex items-center justify-center shrink-0">
                                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{i + 1}</span>
                            </div>
                            <p className="text-sm text-gray-700 dark:text-gray-300 flex-1">{tip}</p>
                            <button
                                onClick={() => { navigator.clipboard.writeText(tip); toast.success("Tip copied!"); }}
                                className="opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <Copy className="w-3.5 h-3.5 text-gray-400" />
                            </button>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
}
