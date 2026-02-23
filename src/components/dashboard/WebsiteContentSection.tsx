"use client";

import { motion } from "framer-motion";
import { Copy, RefreshCw, Globe, Check } from "lucide-react";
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
                <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-teal-500/20 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-teal-600 dark:text-teal-400" />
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

function CopyableBlock({ label, content }: { label: string; content: string }) {
    const [copied, setCopied] = useState(false);
    const handleCopy = () => {
        navigator.clipboard.writeText(content);
        setCopied(true);
        toast.success(`${label} copied!`);
        setTimeout(() => setCopied(false), 2000);
    };
    return (
        <div className="group">
            <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-bold tracking-widest text-gray-400 uppercase">{label}</p>
                <button onClick={handleCopy} className="flex items-center gap-1 text-xs text-indigo-600 dark:text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? "Copied!" : "Copy"}
                </button>
            </div>
            <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-4 text-sm text-gray-800 dark:text-gray-200 leading-relaxed">
                {content}
            </div>
        </div>
    );
}

export default function WebsiteContentSection() {
    const { plan } = useBrandStore();
    const data = plan?.website_content;

    const handleCopy = () => {
        if (!data) return;
        const text = `Hero: ${data.hero_headline}\n\n${data.hero_subheadline}\n\nAbout: ${data.about_section}\n\nCTA: ${data.cta_text}`;
        navigator.clipboard.writeText(text);
        toast.success("All website content copied!");
    };

    const handleRegenerate = () => toast("Regenerating website copy…", { icon: "🔄" });

    if (!data) return null;

    return (
        <div>
            <SectionHeader
                title="Website Content"
                icon={Globe}
                onCopy={handleCopy}
                onRegenerate={handleRegenerate}
            />

            {/* Hero Preview */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-br from-indigo-600 to-pink-600 rounded-2xl p-8 mb-5 text-white relative overflow-hidden"
            >
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white" />
                    <div className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full bg-white" />
                </div>
                <div className="relative z-10">
                    <p className="text-xs font-bold opacity-70 uppercase tracking-widest mb-3">HERO SECTION PREVIEW</p>
                    <h2 className="text-2xl sm:text-3xl font-black mb-3 leading-tight">{data.hero_headline}</h2>
                    <p className="text-white/80 text-sm leading-relaxed mb-5 max-w-md">{data.hero_subheadline}</p>
                    <button className="bg-white text-indigo-700 font-bold px-5 py-2.5 rounded-xl text-sm">
                        {data.cta_text}
                    </button>
                </div>
            </motion.div>

            {/* Content Blocks */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="bg-white dark:bg-[#1A1A2E] rounded-2xl border border-gray-100 dark:border-white/5 p-6 space-y-6"
            >
                <CopyableBlock label="Hero Headline" content={data.hero_headline} />
                <CopyableBlock label="Hero Subheadline" content={data.hero_subheadline} />
                <CopyableBlock label="About Section" content={data.about_section} />
                <CopyableBlock label="CTA Button Text" content={data.cta_text} />
            </motion.div>
        </div>
    );
}
