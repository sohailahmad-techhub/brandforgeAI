"use client";

import { motion } from "framer-motion";
import { Copy, RefreshCw, BookOpen, CheckCircle } from "lucide-react";
import { useBrandStore } from "@/store/brandStore";
import toast from "react-hot-toast";
import { cn } from "@/lib/utils";

const priorityColor: Record<string, string> = {
    High: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
    Medium: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
    Low: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
};

function SectionHeader({ title, icon: Icon, onCopy, onRegenerate }: {
    title: string; icon: React.ComponentType<{ className?: string }>;
    onCopy: () => void; onRegenerate: () => void;
}) {
    return (
        <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-50 dark:bg-orange-500/20 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-orange-600 dark:text-orange-400" />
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

export default function SellingGuideSection() {
    const { plan } = useBrandStore();
    const data = plan?.selling_guide;

    const handleCopy = () => {
        if (!data) return;
        navigator.clipboard.writeText(JSON.stringify(data, null, 2));
        toast.success("Selling guide copied!");
    };

    const handleRegenerate = () => toast("Regenerating selling guide…", { icon: "🔄" });

    if (!data) return null;

    return (
        <div>
            <SectionHeader
                title="Selling Guide"
                icon={BookOpen}
                onCopy={handleCopy}
                onRegenerate={handleRegenerate}
            />

            {/* Sales Channels */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-[#1A1A2E] rounded-2xl border border-gray-100 dark:border-white/5 p-6 mb-5"
            >
                <p className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-4">RECOMMENDED SALES CHANNELS</p>
                <div className="space-y-3">
                    {data.channels.map((channel, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.08 }}
                            className="flex items-start gap-4 p-4 rounded-xl bg-gray-50 dark:bg-white/5 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-colors"
                        >
                            <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="font-semibold text-sm text-gray-900 dark:text-white">{channel.name}</span>
                                    <span className={cn("text-xs px-2 py-0.5 rounded-full font-bold", priorityColor[channel.priority])}>
                                        {channel.priority}
                                    </span>
                                </div>
                                <p className="text-xs text-gray-500 dark:text-gray-400">{channel.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            {/* Sales Tips */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white dark:bg-[#1A1A2E] rounded-2xl border border-gray-100 dark:border-white/5 p-6"
            >
                <p className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-4 flex items-center gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-500" /> SALES TIPS FOR PAKISTAN
                </p>
                <div className="space-y-3">
                    {data.sales_tips.map((tip, i) => (
                        <div key={i} className="flex items-start gap-3 group">
                            <div className="mt-0.5 w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center shrink-0">
                                <CheckCircle className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                            </div>
                            <p className="text-sm text-gray-700 dark:text-gray-300 flex-1">{tip}</p>
                            <button
                                onClick={() => { navigator.clipboard.writeText(tip); toast.success("Tip copied!"); }}
                                className="opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
                            >
                                <Copy className="w-3.5 h-3.5 text-gray-400" />
                            </button>
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
}
