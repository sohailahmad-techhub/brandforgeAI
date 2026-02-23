"use client";

import { motion } from "framer-motion";
import { Copy, RefreshCw, TrendingUp, Star } from "lucide-react";
import { useBrandStore } from "@/store/brandStore";
import toast from "react-hot-toast";
import { cn } from "@/lib/utils";

const gradients = [
    "from-indigo-500 to-purple-500",
    "from-pink-500 to-rose-500",
    "from-emerald-500 to-teal-500",
];

function SectionHeader({ title, icon: Icon, onCopy, onRegenerate }: {
    title: string; icon: React.ComponentType<{ className?: string }>;
    onCopy: () => void; onRegenerate: () => void;
}) {
    return (
        <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-500/20 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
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

export default function BrandNamesSection() {
    const { plan } = useBrandStore();
    const data = plan?.brand_names;

    const handleCopy = () => {
        if (!data) return;
        const text = data.map((n) => `${n.name}: "${n.tagline}"`).join("\n");
        navigator.clipboard.writeText(text);
        toast.success("Brand names copied to clipboard!");
    };

    const handleRegenerate = () => toast("Generating new brand name suggestions…", { icon: "🔄" });

    if (!data) return null;

    return (
        <div>
            <SectionHeader
                title="Brand Names"
                icon={TrendingUp}
                onCopy={handleCopy}
                onRegenerate={handleRegenerate}
            />

            <div className="space-y-4">
                {data.map((brand, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: i * 0.1 }}
                        className="bg-white dark:bg-[#1A1A2E] rounded-2xl border border-gray-100 dark:border-white/5 p-6 flex flex-col sm:flex-row sm:items-center gap-5 group hover:border-indigo-200 dark:hover:border-indigo-500/30 transition-colors"
                    >
                        {/* Number badge */}
                        <div className={cn(
                            "w-14 h-14 shrink-0 rounded-2xl bg-gradient-to-br flex items-center justify-center text-white font-black text-xl shadow-lg",
                            gradients[i % gradients.length]
                        )}>
                            {i + 1}
                        </div>

                        {/* Content */}
                        <div className="flex-1">
                            <div className="flex items-start justify-between gap-3">
                                <div>
                                    <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-1">{brand.name}</h3>
                                    <p className="text-indigo-600 dark:text-indigo-400 font-medium text-sm italic">"{brand.tagline}"</p>
                                </div>
                                {i === 0 && (
                                    <span className="shrink-0 flex items-center gap-1 px-2.5 py-1 rounded-full bg-yellow-50 dark:bg-yellow-500/20 text-yellow-600 dark:text-yellow-400 text-xs font-bold">
                                        <Star className="w-3 h-3 fill-current" /> TOP PICK
                                    </span>
                                )}
                            </div>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 leading-relaxed">{brand.reason}</p>
                        </div>

                        {/* Copy button */}
                        <button
                            onClick={() => {
                                navigator.clipboard.writeText(`${brand.name} — ${brand.tagline}`);
                                toast.success(`"${brand.name}" copied!`);
                            }}
                            className="shrink-0 w-9 h-9 rounded-xl border border-gray-200 dark:border-white/10 flex items-center justify-center text-gray-400 hover:text-indigo-600 hover:border-indigo-300 transition-all opacity-0 group-hover:opacity-100"
                        >
                            <Copy className="w-4 h-4" />
                        </button>
                    </motion.div>
                ))}
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mt-5 p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-500/20"
            >
                <p className="text-sm text-indigo-700 dark:text-indigo-300 font-medium">
                    💡 <strong>Pro Tip:</strong> Before finalizing your brand name, check trademark availability at TRADEMARKS.GOV.PK and domain availability at .com.pk registry.
                </p>
            </motion.div>
        </div>
    );
}
