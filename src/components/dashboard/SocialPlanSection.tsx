"use client";

import { motion } from "framer-motion";
import { Copy, RefreshCw, Share2, Hash } from "lucide-react";
import { useBrandStore } from "@/store/brandStore";
import toast from "react-hot-toast";

const platformColors: Record<string, string> = {
    Instagram: "from-pink-500 to-purple-500",
    TikTok: "from-gray-900 to-gray-700 dark:from-gray-100 dark:to-gray-300",
    Facebook: "from-blue-600 to-blue-500",
    Pinterest: "from-red-600 to-red-500",
};

const platformEmojis: Record<string, string> = {
    Instagram: "📸",
    TikTok: "🎵",
    Facebook: "👥",
    Pinterest: "📌",
};

function SectionHeader({ title, icon: Icon, onCopy, onRegenerate }: {
    title: string; icon: React.ComponentType<{ className?: string }>;
    onCopy: () => void; onRegenerate: () => void;
}) {
    return (
        <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-500/20 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-purple-600 dark:text-purple-400" />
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

export default function SocialPlanSection() {
    const { plan } = useBrandStore();
    const data = plan?.social_plan;

    const handleCopy = () => {
        if (!data) return;
        navigator.clipboard.writeText(JSON.stringify(data, null, 2));
        toast.success("Social plan copied!");
    };

    const handleRegenerate = () => toast("Regenerating social media plan…", { icon: "🔄" });

    if (!data) return null;

    return (
        <div>
            <SectionHeader
                title="Social Media Plan"
                icon={Share2}
                onCopy={handleCopy}
                onRegenerate={handleRegenerate}
            />

            {/* Platforms */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                {data.platforms.map((platform, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-white dark:bg-[#1A1A2E] rounded-2xl border border-gray-100 dark:border-white/5 p-5"
                    >
                        <div className="flex items-center gap-3 mb-3">
                            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${platformColors[platform.name] || "from-gray-500 to-gray-600"} flex items-center justify-center text-lg shadow-md`}>
                                {platformEmojis[platform.name] || "📱"}
                            </div>
                            <div>
                                <div className="font-bold text-sm text-gray-900 dark:text-white">{platform.name}</div>
                                <div className="text-xs text-indigo-600 dark:text-indigo-400 font-medium">{platform.frequency}</div>
                            </div>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{platform.content_type}</p>
                    </motion.div>
                ))}
            </div>

            {/* Hashtags */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white dark:bg-[#1A1A2E] rounded-2xl border border-gray-100 dark:border-white/5 p-6 mb-5"
            >
                <div className="flex items-center justify-between mb-4">
                    <p className="text-xs font-bold tracking-widest text-gray-400 uppercase flex items-center gap-2">
                        <Hash className="w-3.5 h-3.5" /> RECOMMENDED HASHTAGS
                    </p>
                    <button
                        onClick={() => { navigator.clipboard.writeText(data.hashtags.join(" ")); toast.success("Hashtags copied!"); }}
                        className="flex items-center gap-1 text-xs text-indigo-600 dark:text-indigo-400 hover:underline"
                    >
                        <Copy className="w-3.5 h-3.5" /> Copy All
                    </button>
                </div>
                <div className="flex flex-wrap gap-2">
                    {data.hashtags.map((tag, i) => (
                        <button
                            key={i}
                            onClick={() => { navigator.clipboard.writeText(tag); toast.success(`${tag} copied!`); }}
                            className="px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 text-sm font-medium hover:bg-indigo-100 dark:hover:bg-indigo-500/30 transition-colors"
                        >
                            {tag}
                        </button>
                    ))}
                </div>
            </motion.div>

            {/* Content Ideas */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-white dark:bg-[#1A1A2E] rounded-2xl border border-gray-100 dark:border-white/5 p-6"
            >
                <p className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-4">CONTENT IDEAS</p>
                <div className="space-y-3">
                    {data.content_ideas.map((idea, i) => (
                        <div key={i} className="flex items-start gap-3 group">
                            <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
                                {i + 1}
                            </div>
                            <p className="text-sm text-gray-700 dark:text-gray-300 flex-1">{idea}</p>
                            <button
                                onClick={() => { navigator.clipboard.writeText(idea); toast.success("Idea copied!"); }}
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
