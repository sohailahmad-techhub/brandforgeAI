"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, Moon, Sun, Globe, Menu, X, HelpCircle, ChevronRight } from "lucide-react";
import { useBrandStore } from "@/store/brandStore";
import { cn } from "@/lib/utils";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const { darkMode, toggleDarkMode, language, toggleLanguage } = useBrandStore();
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
    }, [darkMode]);

    const navLinks = [
        { label: language === "en" ? "Features" : "خصوصیات", href: "/#features" },
        { label: language === "en" ? "Process" : "عمل", href: "/#how-it-works" },
        { label: language === "en" ? "Pricing" : "قیمت", href: "/#pricing" },
    ];

    const isDashboard = pathname?.includes("/dashboard");

    return (
        <>
            <motion.header
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className={cn(
                    "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                    scrolled || isDashboard
                        ? "bg-white/90 dark:bg-[#0F0F1A]/90 backdrop-blur-xl shadow-lg border-b border-gray-100 dark:border-white/5"
                        : "bg-transparent"
                )}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-2 group">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-600 to-pink-500 flex items-center justify-center shadow-lg group-hover:shadow-indigo-500/40 transition-shadow">
                                <Zap className="w-4 h-4 text-white" />
                            </div>
                            <span className="font-bold text-lg text-gray-900 dark:text-white">
                                BrandForge <span className="gradient-text">AI</span>
                            </span>
                        </Link>

                        {/* Desktop Nav */}
                        {!isDashboard && (
                            <nav className="hidden md:flex items-center gap-8">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        className="text-sm font-medium text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400 transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                ))}
                            </nav>
                        )}

                        {/* Right Actions */}
                        <div className="flex items-center gap-2">
                            <button
                                onClick={toggleLanguage}
                                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
                            >
                                <Globe className="w-4 h-4" />
                                {language === "en" ? "اردو" : "EN"}
                            </button>

                            <button
                                onClick={toggleDarkMode}
                                className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
                            >
                                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                            </button>

                            {!isDashboard && (
                                <>
                                    <Link
                                        href="/"
                                        className="hidden sm:flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
                                    >
                                        <HelpCircle className="w-4 h-4" />
                                        {language === "en" ? "Support" : "مدد"}
                                    </Link>

                                    <Link
                                        href="/create"
                                        className="gradient-btn px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-1.5 shadow-lg"
                                    >
                                        {language === "en" ? "Get Started" : "شروع کریں"}
                                        <ChevronRight className="w-3.5 h-3.5" />
                                    </Link>
                                </>
                            )}

                            <button
                                onClick={() => setMobileOpen(!mobileOpen)}
                                className="md:hidden w-9 h-9 rounded-lg flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
                            >
                                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {mobileOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="md:hidden bg-white dark:bg-[#1A1A2E] border-t border-gray-100 dark:border-white/5"
                        >
                            <div className="px-4 py-4 space-y-3">
                                {!isDashboard && navLinks.map((link) => (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => setMobileOpen(false)}
                                        className="block py-2 text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-indigo-600 transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                ))}
                                <button
                                    onClick={() => { toggleLanguage(); setMobileOpen(false); }}
                                    className="flex items-center gap-2 py-2 text-sm font-medium text-gray-700 dark:text-gray-200"
                                >
                                    <Globe className="w-4 h-4" />
                                    {language === "en" ? "Switch to اردو" : "Switch to English"}
                                </button>
                                <Link
                                    href="/create"
                                    onClick={() => setMobileOpen(false)}
                                    className="gradient-btn w-full py-2.5 rounded-xl text-sm font-semibold text-center block mt-2"
                                >
                                    {language === "en" ? "Get Started Free" : "مفت شروع کریں"}
                                </Link>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.header>
        </>
    );
}
