"use client";

import { motion } from "framer-motion";
import { Copy, RefreshCw, Fingerprint, Check } from "lucide-react";
import { useBrandStore } from "@/store/brandStore";
import toast from "react-hot-toast";
import { useState } from "react";

function SectionHeader({ title, icon: Icon, onCopy, onRegenerate }: {
    title: string; icon: React.ComponentType<{ className?: string }>;
    onCopy: () => void; onRegenerate: () => void;
}) {
    return (
        <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-pink-50 dark:bg-pink-500/20 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-pink-600 dark:text-pink-400" />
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

export default function BrandIdentitySection() {
    const { plan } = useBrandStore();
    const data = plan?.brand_identity;
    const [copiedMission, setCopiedMission] = useState(false);

    const handleCopy = () => {
        if (!data) return;
        navigator.clipboard.writeText(JSON.stringify(data, null, 2));
        toast.success("Brand identity data copied!");
    };

    const handleCopyMission = () => {
        if (!data) return;
        navigator.clipboard.writeText(data.core_mission);
        setCopiedMission(true);
        toast.success("Mission statement copied!");
        setTimeout(() => setCopiedMission(false), 2000);
    };

    const handleRegenerate = () => toast("Regenerating brand identity…", { icon: "🔄" });

    if (!data) return null;

    return (
        <div>
            <SectionHeader
                title="Brand Identity"
                icon={Fingerprint}
                onCopy={handleCopy}
                onRegenerate={handleRegenerate}
            />

            {/* Core Mission */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-[#1A1A2E] rounded-2xl border border-gray-100 dark:border-white/5 p-6 mb-5"
            >
                <div className="flex items-center justify-between mb-3">
                    <p className="text-xs font-bold tracking-widest text-gray-400 uppercase">CORE MISSION</p>
                    <button onClick={handleCopyMission} className="flex items-center gap-1 text-xs text-indigo-600 dark:text-indigo-400 hover:underline">
                        {copiedMission ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        {copiedMission ? "Copied!" : "Copy"}
                    </button>
                </div>
                <blockquote className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white leading-relaxed border-l-4 border-indigo-500 pl-4">
                    "{data.core_mission}"
                </blockquote>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
                {/* Brand Personality */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-white dark:bg-[#1A1A2E] rounded-2xl border border-gray-100 dark:border-white/5 p-6"
                >
                    <p className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-4">BRAND PERSONALITY</p>
                    <div className="space-y-4">
                        {data.personality_traits.map((trait, i) => (
                            <div key={i}>
                                <div className="flex justify-between items-center mb-1.5">
                                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{trait.trait}</span>
                                    <span className="text-sm font-bold text-gray-900 dark:text-white">{trait.score}%</span>
                                </div>
                                <div className="h-2 bg-gray-100 dark:bg-white/10 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${trait.score}%` }}
                                        transition={{ duration: 0.8, delay: i * 0.1 }}
                                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-pink-500"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Visual Design */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 }}
                    className="bg-white dark:bg-[#1A1A2E] rounded-2xl border border-gray-100 dark:border-white/5 p-6 space-y-5"
                >
                    <div>
                        <p className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-3">PRIMARY PALETTE</p>
                        <div className="flex gap-3">
                            {data.primary_palette.map((color, i) => (
                                <button
                                    key={i}
                                    onClick={() => { navigator.clipboard.writeText(color); toast.success(`Color ${color} copied!`); }}
                                    className="group relative"
                                    title={color}
                                >
                                    <div
                                        className="w-10 h-10 rounded-xl shadow-md ring-2 ring-white dark:ring-gray-800 group-hover:scale-110 transition-transform"
                                        style={{ backgroundColor: color }}
                                    />
                                    <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                        {color}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <p className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-3">TYPOGRAPHY</p>
                        <div className="bg-gray-50 dark:bg-white/5 rounded-xl px-4 py-3">
                            <span className="text-base font-semibold text-gray-900 dark:text-white">{data.typography}</span>
                        </div>
                    </div>

                    <div>
                        <p className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-3">LOGO STYLE</p>
                        <div className="h-20 rounded-xl bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center">
                            <span className="text-white font-black text-2xl tracking-tight">B•P</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
