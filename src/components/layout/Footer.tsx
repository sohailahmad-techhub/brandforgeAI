"use client";

import Link from "next/link";
import { Zap } from "lucide-react";
import { useBrandStore } from "@/store/brandStore";

export default function Footer() {
    const { language } = useBrandStore();

    const footerLinks = {
        product: [
            { label: language === "en" ? "Features" : "خصوصیات", href: "/#features" },
            { label: language === "en" ? "Pricing" : "قیمت", href: "/#pricing" },
            { label: language === "en" ? "Changelog" : "تبدیلیاں", href: "#" },
        ],
        company: [
            { label: language === "en" ? "About" : "ہمارے بارے میں", href: "#" },
            { label: language === "en" ? "Blog" : "بلاگ", href: "#" },
            { label: language === "en" ? "Careers" : "ملازمت", href: "#" },
        ],
        support: [
            { label: language === "en" ? "Help Center" : "مدد مرکز", href: "#" },
            { label: language === "en" ? "Privacy Policy" : "رازداری پالیسی", href: "#" },
            { label: language === "en" ? "Terms of Service" : "شرائط خدمت", href: "#" },
        ],
    };

    return (
        <footer className="bg-white dark:bg-[#0F0F1A] border-t border-gray-100 dark:border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-600 to-pink-500 flex items-center justify-center">
                                <Zap className="w-4 h-4 text-white" />
                            </div>
                            <span className="font-bold text-gray-900 dark:text-white">
                                BrandForge <span className="gradient-text">AI</span>
                            </span>
                        </Link>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 leading-relaxed">
                            {language === "en"
                                ? "AI-powered brand launch platform built for Pakistan's entrepreneurs."
                                : "پاکستان کے کاروباری افراد کے لیے AI سے چلنے والا برانڈ لانچ پلیٹ فارم۔"}
                        </p>

                    </div>

                    {/* Links */}
                    {Object.entries(footerLinks).map(([category, links]) => (
                        <div key={category}>
                            <h4 className="font-semibold text-sm text-gray-900 dark:text-white mb-4 uppercase tracking-wider">
                                {category}
                            </h4>
                            <ul className="space-y-2.5">
                                {links.map((link) => (
                                    <li key={link.label}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="border-t border-gray-100 dark:border-white/5 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-gray-400 dark:text-gray-500">
                        © 2024 BrandPilot AI. {language === "en" ? "All rights reserved." : "تمام حقوق محفوظ ہیں۔"}
                    </p>
                    <p className="text-xs text-gray-400 dark:text-gray-500 flex items-center gap-1">
                        Powered by{" "}
                        <span className="gradient-text font-semibold">BrandPilot AI Engine</span>
                    </p>
                </div>
            </div>
        </footer>
    );
}
