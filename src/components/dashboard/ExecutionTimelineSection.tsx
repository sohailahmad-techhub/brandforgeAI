"use client";

import { motion } from "framer-motion";
import { Copy, RefreshCw, Calendar, CheckCircle, PieChart } from "lucide-react";
import { useBrandStore } from "@/store/brandStore";
import toast from "react-hot-toast";
import { cn } from "@/lib/utils";

const phaseColors = [
    { ring: "border-indigo-500", bg: "bg-indigo-500", light: "bg-indigo-50 dark:bg-indigo-900/20" },
    { ring: "border-pink-500", bg: "bg-pink-500", light: "bg-pink-50 dark:bg-pink-900/20" },
    { ring: "border-emerald-500", bg: "bg-emerald-500", light: "bg-emerald-50 dark:bg-emerald-900/20" },
    { ring: "border-violet-500", bg: "bg-violet-500", light: "bg-violet-50 dark:bg-violet-900/20" },
];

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

export default function ExecutionTimelineSection() {
    const { plan, formData } = useBrandStore();
    const data = plan?.execution_plan;

    const handleCopy = () => {
        if (!data) return;
        navigator.clipboard.writeText(JSON.stringify(data, null, 2));
        toast.success("Execution timeline copied!");
    };

    const handleRegenerate = () => toast("Regenerating execution plan…", { icon: "🔄" });

    if (!data) return null;

    return (
        <div>
            <SectionHeader
                title="Execution Timeline"
                icon={Calendar}
                onCopy={handleCopy}
                onRegenerate={handleRegenerate}
            />

            {/* Total Timeline Banner */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-5 mb-5 flex items-center gap-4 text-white"
            >
                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                    <Calendar className="w-6 h-6" />
                </div>
                <div>
                    <div className="text-2xl font-black">{data.total_timeline}</div>
                    <div className="text-white/70 text-sm">Total Launch Timeline</div>
                </div>
            </motion.div>

            {/* Phases Timeline */}
            <div className="bg-white dark:bg-[#1A1A2E] rounded-2xl border border-gray-100 dark:border-white/5 p-6 mb-5">
                <p className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-6">LAUNCH PHASES</p>
                <div className="relative">
                    {/* Vertical line */}
                    <div className="absolute left-5 top-6 bottom-0 w-0.5 bg-gray-100 dark:bg-white/10" />
                    <div className="space-y-6">
                        {data.phases.map((phase, i) => {
                            const colors = phaseColors[i % phaseColors.length];
                            return (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.12 }}
                                    className="relative pl-14"
                                >
                                    {/* Circle node */}
                                    <div className={cn(
                                        "absolute left-0 w-10 h-10 rounded-full border-2 flex items-center justify-center bg-white dark:bg-[#1A1A2E]",
                                        colors.ring
                                    )}>
                                        <span className={cn("w-4 h-4 rounded-full", colors.bg)} />
                                    </div>

                                    {/* Content */}
                                    <div className={cn("rounded-xl p-4", colors.light)}>
                                        <div className="flex items-center justify-between mb-2">
                                            <h3 className="font-bold text-gray-900 dark:text-white">{phase.phase}</h3>
                                            <span className="text-xs px-2.5 py-1 rounded-full bg-white dark:bg-white/10 text-gray-600 dark:text-gray-300 font-medium">
                                                {phase.duration}
                                            </span>
                                        </div>
                                        <div className="space-y-1.5">
                                            {phase.tasks.map((task, j) => (
                                                <div key={j} className="flex items-center gap-2">
                                                    <CheckCircle className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                                                    <span className="text-sm text-gray-600 dark:text-gray-300">{task}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Budget Breakdown */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-white dark:bg-[#1A1A2E] rounded-2xl border border-gray-100 dark:border-white/5 p-6"
            >
                <div className="flex items-center gap-2 mb-5">
                    <PieChart className="w-4 h-4 text-indigo-500" />
                    <p className="text-xs font-bold tracking-widest text-gray-400 uppercase">BUDGET BREAKDOWN</p>
                </div>
                <div className="space-y-4">
                    {data.budget_breakdown.map((item, i) => (
                        <div key={i}>
                            <div className="flex justify-between items-center mb-1.5">
                                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{item.item}</span>
                                <div className="flex items-center gap-3">
                                    <span className="text-xs text-gray-400">{item.percentage}%</span>
                                    <span className="text-sm font-bold text-gray-900 dark:text-white">
                                        PKR {item.amount.toLocaleString()}
                                    </span>
                                </div>
                            </div>
                            <div className="h-2 bg-gray-100 dark:bg-white/10 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${item.percentage}%` }}
                                    transition={{ duration: 0.8, delay: i * 0.1 }}
                                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-pink-500"
                                />
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100 dark:border-white/5 flex justify-between items-center">
                    <span className="text-sm font-bold text-gray-900 dark:text-white">Total Budget</span>
                    <span className="text-base font-black text-indigo-600 dark:text-indigo-400">
                        PKR {formData.budget?.toLocaleString()}/month
                    </span>
                </div>
            </motion.div>
        </div>
    );
}
