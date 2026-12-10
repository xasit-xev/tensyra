"use client";

import { useState } from "react";
import Link from "next/link";

const PILLARS = [
    {
        id: "ai-ml",
        tabLabel: "AI & ML",
        indexLabel: "01/03",
        badge: "Train & deploy",
        title: "AI & Machine Learning",
        description:
            "Production Machine Learning, Deep Learning, NLP and Computer Vision models engineered in Python, PyTorch and TensorFlow.",
        exploreHref: "/services#ai-ml",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                <rect x="4" y="4" width="16" height="16" rx="2" />
                <rect x="9" y="9" width="6" height="6" />
                <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
            </svg>
        ),
        services: [
            {
                title: "Machine Learning (ML)",
                href: "/services/machine-learning",
                icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5">
                        <circle cx="6" cy="6" r="2.5" />
                        <circle cx="18" cy="6" r="2.5" />
                        <circle cx="12" cy="18" r="2.5" />
                        <path d="M8.2 7.5 11 15.8M15.8 7.5 13 15.8M8.5 6h7" />
                    </svg>
                ),
            },
            {
                title: "Deep Learning",
                href: "/services/deep-learning",
                icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5">
                        <circle cx="5" cy="7" r="2" />
                        <circle cx="5" cy="17" r="2" />
                        <circle cx="12" cy="12" r="2" />
                        <circle cx="19" cy="12" r="2" />
                        <path d="M7 7l3 4M7 17l3-4M14 12h3" />
                    </svg>
                ),
            },
            {
                title: "Natural Language (NLP)",
                href: "/services/nlp",
                icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5">
                        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                    </svg>
                ),
            },
            {
                title: "Computer Vision",
                href: "/services/computer-vision",
                icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5">
                        <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z" />
                        <circle cx="12" cy="12" r="3" />
                    </svg>
                ),
            },
            {
                title: "Predictive Analytics",
                href: "/services/predictive-analytics",
                icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5">
                        <path d="M3 17l6-6 4 4 8-8" />
                        <path d="M17 7h4v4" />
                    </svg>
                ),
            },
            {
                title: "Neural Networks",
                href: "/services/neural-networks",
                icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5">
                        <polygon points="12 2 2 7 12 12 22 7 12 2" />
                        <polyline points="2 12 12 17 22 12" />
                        <polyline points="2 17 12 22 22 17" />
                    </svg>
                ),
            },
        ],
    },
    {
        id: "generative-ai",
        tabLabel: "GenAI & LLMs",
        indexLabel: "02/03",
        badge: "Reason & automate",
        title: "Generative AI & LLMs",
        description:
            "Enterprise Large Language Models, RAG search and autonomous AI Automation powered by OpenAI, Hugging Face and LangChain.",
        exploreHref: "/services#generative-ai",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
            </svg>
        ),
        services: [
            {
                title: "Generative AI",
                href: "/services/generative-ai",
                icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                ),
            },
            {
                title: "Large Language Models",
                href: "/services/llms",
                icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5">
                        <rect x="5" y="3" width="14" height="18" rx="2" />
                        <path d="M9 7h6M9 11h6M9 15h4" />
                    </svg>
                ),
            },
            {
                title: "AI Automation",
                href: "/services/ai-automation",
                icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5">
                        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4" />
                    </svg>
                ),
            },
            {
                title: "RAG & Vector Search",
                href: "/services/rag-search",
                icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5">
                        <circle cx="11" cy="11" r="8" />
                        <path d="m21 21-4.3-4.3" />
                    </svg>
                ),
            },
            {
                title: "AI Agents & Copilots",
                href: "/services/conversational-ai",
                icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5">
                        <rect x="3" y="5" width="18" height="14" rx="2" />
                        <path d="m3 7 9 6 9-6" />
                    </svg>
                ),
            },
            {
                title: "AI Guardrails",
                href: "/services/ai-guardrails",
                icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5">
                        <rect x="4" y="11" width="16" height="10" rx="2" />
                        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                    </svg>
                ),
            },
        ],
    },
    {
        id: "data-science",
        tabLabel: "Data & Analytics",
        indexLabel: "03/03",
        badge: "Ingest & predict",
        title: "Data Science & Analytics",
        description:
            "Scalable Data Science, SQL analytics and clean feature pipelines built with Pandas, NumPy, Scikit-learn and Keras.",
        exploreHref: "/services#data-science",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                <path d="M18 20V10M12 20V4M6 20v-6" />
            </svg>
        ),
        services: [
            {
                title: "Data Science",
                href: "/services/data-science",
                icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5">
                        <path d="M9 3h6M10 3v5l-4.5 7.5A2 2 0 0 0 7.2 18.5h9.6a2 2 0 0 0 1.7-3L14 8V3" />
                    </svg>
                ),
            },
            {
                title: "Data Analytics",
                href: "/services/data-analytics",
                icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5">
                        <path d="M18 20V10M12 20V4M6 20v-6" />
                    </svg>
                ),
            },
            {
                title: "Python & Pandas",
                href: "/services/data-engineering",
                icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5">
                        <polyline points="16 18 22 12 16 6" />
                        <polyline points="8 6 2 12 8 18" />
                    </svg>
                ),
            },
            {
                title: "Scikit-learn & Keras",
                href: "/services/feature-stores",
                icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5">
                        <rect x="3" y="3" width="7" height="7" rx="1" />
                        <rect x="14" y="3" width="7" height="7" rx="1" />
                        <rect x="14" y="14" width="7" height="7" rx="1" />
                        <rect x="3" y="14" width="7" height="7" rx="1" />
                    </svg>
                ),
            },
            {
                title: "SQL & Warehousing",
                href: "/services/sql-analytics",
                icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5">
                        <ellipse cx="12" cy="5" rx="9" ry="3" />
                        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
                    </svg>
                ),
            },
            {
                title: "Anomaly Detection",
                href: "/services/anomaly-detection",
                icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5">
                        <path d="M12 9v4M12 17h.01" />
                        <path d="M10.3 3.6 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.6a2 2 0 0 0-3.4 0z" />
                    </svg>
                ),
            },
        ],
    },
];

function ArrowUpRight({ className = "h-3.5 w-3.5" }) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className={className}
        >
            <path d="M7 17 17 7" />
            <path d="M8 7h9v9" />
        </svg>
    );
}

function PillarMockup({ pillarId }) {
    if (pillarId === "ai-ml") {
        return (
            <div className="relative flex h-56 items-center justify-center">
                {/* Main Inference Card */}
                <div className="relative w-full max-w-[270px] rounded-2xl border border-white/10 bg-[#0A0F1C]/95 p-3.5 shadow-xl">
                    {/* Prompt / Search Input */}
                    <div className="flex items-center justify-between rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] text-gray-300">
                        <div className="flex items-center gap-2 truncate">
                            <span className="font-semibold text-[#60A5FA]">AI</span>
                            <span className="truncate">vision &amp; intent classification</span>
                        </div>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5 shrink-0 text-gray-400">
                            <circle cx="11" cy="11" r="7" />
                            <path d="m20 20-3.5-3.5" />
                        </svg>
                    </div>

                    {/* Active Model Output */}
                    <div className="mt-2.5 rounded-xl border border-[#2563EB]/45 bg-[#2563EB]/10 p-2.5">
                        <div className="flex items-center justify-between text-[10px]">
                            <div className="flex items-center gap-1.5">
                                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#2563EB] text-[8px] font-bold text-white">
                                    PT
                                </span>
                                <span className="font-medium text-gray-300">pytorch.tensyra.ai</span>
                            </div>
                            <span className="rounded-full bg-[#2563EB]/20 px-1.5 py-0.5 font-semibold text-[#93C5FD]">
                                99.2%
                            </span>
                        </div>
                        <div className="font-heading mt-1.5 text-xs font-semibold text-[#60A5FA]">
                            Tensyra Vision · Real-time NLP
                        </div>
                        <div className="mt-1 flex items-center gap-1 text-[10px] text-gray-400">
                            <span className="text-[#60A5FA]">★★★★★</span>
                            <span>4.9 · TensorFlow &amp; Keras</span>
                        </div>
                    </div>

                    {/* Skeleton Lines */}
                    <div className="mt-2.5 space-y-1.5 px-1">
                        <div className="h-1.5 w-3/4 rounded-full bg-white/10" />
                        <div className="h-1.5 w-1/2 rounded-full bg-white/[0.06]" />
                    </div>
                </div>

                {/* Top-Right Floating Metric */}
                <div className="absolute top-3 right-0 rounded-xl border border-white/10 bg-[#111827]/95 px-2.5 py-1.5 shadow-lg backdrop-blur-md">
                    <div className="flex items-center gap-2">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#2563EB]/20 text-[9px] font-bold text-[#60A5FA]">
                            ⚡
                        </span>
                        <div>
                            <div className="text-[9px] text-gray-400">Latency</div>
                            <div className="font-heading text-xs font-bold text-white">18ms</div>
                        </div>
                    </div>
                </div>

                {/* Bottom-Left Floating Metric */}
                <div className="absolute bottom-2 left-0 rounded-xl border border-white/10 bg-[#111827]/95 px-3 py-2 shadow-lg backdrop-blur-md">
                    <div className="flex items-center gap-2.5">
                        <div>
                            <div className="text-[9px] text-gray-400">Model accuracy</div>
                            <div className="font-heading text-xs font-bold text-[#60A5FA]">+98.4%</div>
                        </div>
                        <svg viewBox="0 0 36 16" fill="none" className="h-4 w-8">
                            <path
                                d="M2 13 L10 9 L18 11 L26 5 L34 2"
                                stroke="#2563EB"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </div>
                </div>
            </div>
        );
    }

    if (pillarId === "generative-ai") {
        return (
            <div className="relative flex h-56 items-center justify-center">
                {/* Main Telemetry Card */}
                <div className="relative w-full max-w-[270px] rounded-2xl border border-white/10 bg-[#0A0F1C]/95 p-4 shadow-xl">
                    <div className="flex items-center justify-between">
                        <span className="text-[9px] font-semibold tracking-wider text-gray-400 uppercase">
                            AI Agents · 30 Days
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#2563EB]/20 px-2 py-0.5 text-[9px] font-semibold text-[#93C5FD]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
                            Live
                        </span>
                    </div>

                    <div className="mt-2 flex items-end justify-between">
                        <div>
                            <div className="text-[10px] text-gray-400">Workflow speed</div>
                            <div className="font-heading text-2xl font-bold text-white">
                                10<span className="text-[#2563EB]">×</span>
                            </div>
                        </div>
                        {/* Mini Bar Chart */}
                        <div className="flex items-end gap-1">
                            {[35, 50, 45, 65, 80, 95].map((h, i) => (
                                <span
                                    key={i}
                                    style={{ height: `${h * 0.28}px` }}
                                    className={`w-1.5 rounded-t-sm ${i >= 4 ? "bg-[#2563EB]" : "bg-[#2563EB]/40"
                                        }`}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Channel Bars */}
                    <div className="mt-3 space-y-2 text-[10px]">
                        {[
                            { name: "OpenAI", pct: "48%", w: "78%" },
                            { name: "Hugging Face", pct: "32%", w: "54%" },
                            { name: "LangChain", pct: "20%", w: "36%" },
                        ].map((row) => (
                            <div key={row.name} className="grid grid-cols-[76px_1fr_28px] items-center gap-2">
                                <span className="truncate font-medium text-gray-300">{row.name}</span>
                                <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                                    <div
                                        style={{ width: row.w }}
                                        className="h-full rounded-full bg-[#2563EB]"
                                    />
                                </div>
                                <span className="text-right text-gray-400">{row.pct}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Top-Right Floating Badge */}
                <div className="absolute top-3 right-0 rounded-xl border border-white/10 bg-[#111827]/95 px-2.5 py-1.5 shadow-lg backdrop-blur-md">
                    <div className="text-[9px] text-gray-400">Hallucinations</div>
                    <div className="font-heading text-xs font-bold text-[#60A5FA]">-94%</div>
                </div>

                {/* Bottom-Right Floating Badge */}
                <div className="absolute right-0 bottom-2 rounded-xl border border-white/10 bg-[#111827]/95 px-2.5 py-1.5 shadow-lg backdrop-blur-md">
                    <div className="flex items-center gap-2">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#2563EB] text-[8px] font-bold text-white">
                            RAG
                        </span>
                        <div>
                            <div className="text-[9px] text-gray-400">Grounded</div>
                            <div className="font-heading text-[11px] font-bold text-white">97.8%</div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // Data Science & Analytics mockup
    return (
        <div className="relative flex h-56 items-center justify-center">
            {/* Floating Stack Pills */}
            <div className="absolute top-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/10 bg-[#111827]/95 px-2.5 py-1 shadow-lg">
                {["Py", "Pd", "NP", "SQL"].map((t) => (
                    <span
                        key={t}
                        className="flex h-5 w-5 items-center justify-center rounded-full bg-[#2563EB]/20 text-[8px] font-bold text-[#93C5FD]"
                    >
                        {t}
                    </span>
                ))}
                <span className="pl-1 text-[9px] font-semibold text-white">+ AI</span>
            </div>

            {/* Browser / Notebook Window */}
            <div className="relative mt-4 w-full max-w-[260px] rounded-2xl border border-white/10 bg-[#0A0F1C]/95 p-3 shadow-xl">
                <div className="flex items-center justify-between border-b border-white/[0.07] pb-2">
                    <div className="flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                        <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
                        <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
                    </div>
                    <span className="rounded-full bg-white/[0.05] px-2.5 py-0.5 text-[9px] text-gray-400">
                        pipeline.tensyra.ai
                    </span>
                </div>

                {/* Dark Code / Notebook Panel */}
                <div className="mt-2.5 rounded-xl bg-[#050811] p-3">
                    <div className="h-1.5 w-2/3 rounded-full bg-[#60A5FA]/50" />
                    <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-white/15" />
                    <div className="mt-3 inline-flex rounded-full bg-[#2563EB] px-2.5 py-0.5 text-[9px] font-semibold text-white">
                        ETL Ready
                    </div>
                </div>

                {/* Mini Metric Blocks */}
                <div className="mt-2.5 grid grid-cols-3 gap-2">
                    <div className="h-7 rounded-lg border border-white/[0.06] bg-white/[0.03]" />
                    <div className="h-7 rounded-lg border border-white/[0.06] bg-white/[0.03]" />
                    <div className="h-7 rounded-lg border border-white/[0.06] bg-white/[0.03]" />
                </div>
            </div>

            {/* Overlapping Side Drawer */}
            <div className="absolute right-0 bottom-7 z-20 w-24 rounded-xl border border-white/15 bg-[#111827] p-2 shadow-xl">
                <div className="h-6 rounded-lg bg-[#2563EB]" />
                <div className="mt-2 space-y-1.5">
                    <div className="h-1.5 w-full rounded-full bg-white/15" />
                    <div className="h-1.5 w-4/5 rounded-full bg-white/10" />
                    <div className="h-1.5 w-3/5 rounded-full bg-white/10" />
                </div>
            </div>

            {/* Bottom-Left Score Ring */}
            <div className="absolute bottom-2 left-0 z-20 flex items-center gap-2 rounded-xl border border-white/10 bg-[#111827]/95 px-2.5 py-1.5 shadow-lg backdrop-blur-md">
                <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#2563EB] text-[9px] font-bold text-[#60A5FA]">
                    99
                </span>
                <div>
                    <div className="text-[9px] text-gray-400">Data Quality</div>
                    <div className="font-heading text-xs font-bold text-white">99 / 100</div>
                </div>
            </div>
        </div>
    );
}

export default function WhatWeDoSection() {
    const [activeIndex, setActiveIndex] = useState(0);
    const activePillar = PILLARS[activeIndex];
    const progressPercent = ((activeIndex + 1) / PILLARS.length) * 100;

    return (
        <section className="font-body relative w-full bg-black px-4 py-16 text-white lg:py-24">
            <div className="mx-auto max-w-7xl">
                {/* HEADER ROW */}
                <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                    <div>
                        {/* Eyebrow Pill */}
                        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                            <span className="text-[11px] font-semibold tracking-[0.16em] text-gray-300 uppercase">
                                What We Do
                            </span>
                        </div>

                        {/* Title */}
                        <h2 className="font-heading mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[42px]">
                            Three Pillars.{" "}
                            <span className="text-[#3B82F6]">One AI Team.</span>
                        </h2>

                        {/* Subtitle */}
                        <p className="mt-2.5 max-w-2xl text-sm text-gray-400">
                            18 services across AI &amp; Machine Learning, Generative AI &amp; LLMs,
                            and Data Science &amp; Analytics—engineered together and measured on real
                            business impact.{" "}
                            <Link
                                href="/services"
                                className="font-medium text-[#60A5FA] transition-colors hover:text-[#93C5FD]"
                            >
                                See all services
                            </Link>
                        </p>
                    </div>

                    {/* Right Pillar Switcher + Progress */}
                    <div className="w-full max-w-sm shrink-0">
                        <div className="flex items-center justify-between gap-1 rounded-full border border-white/10 bg-[#0B0F17] p-1">
                            {PILLARS.map((pillar, idx) => {
                                const isActive = idx === activeIndex;
                                return (
                                    <button
                                        key={pillar.id}
                                        type="button"
                                        onClick={() => setActiveIndex(idx)}
                                        className={`flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium transition-colors duration-200 ${isActive
                                            ? "bg-[#2563EB] text-white shadow-sm"
                                            : "text-gray-400 hover:text-white"
                                            }`}
                                    >
                                        <span className={isActive ? "text-white" : "text-[#60A5FA]"}>
                                            {pillar.icon}
                                        </span>
                                        <span className="truncate">{pillar.tabLabel}</span>
                                    </button>
                                );
                            })}
                        </div>

                        <div className="mt-2.5 flex items-center gap-3 px-1">
                            <span className="font-mono text-[11px] font-semibold text-white">
                                {activePillar.indexLabel.split("/")[0]}{" "}
                                <span className="text-gray-500">/ 03</span>
                            </span>
                            <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
                                <div
                                    style={{ width: `${progressPercent}%` }}
                                    className="h-full rounded-full bg-[#2563EB] transition-all duration-300"
                                />
                            </div>
                            <span className="text-[11px] text-gray-400">Select →</span>
                        </div>
                    </div>
                </div>

                {/* 4-COLUMN GRID */}
                <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-[1fr_1fr_1fr_0.78fr]">
                    {PILLARS.map((pillar, idx) => {
                        const isActive = idx === activeIndex;
                        return (
                            <div
                                key={pillar.id}
                                onMouseEnter={() => setActiveIndex(idx)}
                                className={`relative flex flex-col justify-between overflow-hidden rounded-[28px] border bg-gradient-to-b from-[#2563EB]/[0.11] via-[#0B0F17] to-[#0B0F17] p-5 transition-colors duration-200 ${isActive
                                    ? "border-[#2563EB]"
                                    : "border-white/[0.09] hover:border-[#2563EB]"
                                    }`}
                            >
                                {/* Top Card Content */}
                                <div>
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-gray-300">
                                            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#2563EB] text-white">
                                                {pillar.icon}
                                            </span>
                                            <span>{pillar.badge}</span>
                                        </span>

                                        <Link
                                            href={pillar.exploreHref}
                                            aria-label={`Explore ${pillar.title}`}
                                            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#60A5FA] transition-colors duration-200 hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white"
                                        >
                                            <ArrowUpRight className="h-3.5 w-3.5" />
                                        </Link>
                                    </div>

                                    <h3 className="font-heading mt-4 text-xl font-bold text-white">
                                        {pillar.title}{" "}
                                        <span className="ml-1 font-mono text-[11px] font-medium text-gray-500">
                                            {pillar.indexLabel}
                                        </span>
                                    </h3>

                                    <p className="mt-1.5 text-xs leading-relaxed text-gray-400">
                                        {pillar.description}
                                    </p>

                                    {/* Visual Mockup */}
                                    <div className="my-4">
                                        <PillarMockup pillarId={pillar.id} />
                                    </div>
                                </div>

                                {/* Bottom Services List */}
                                <div className="border-t border-white/[0.08] pt-4">
                                    <div className="mb-3 flex items-center justify-between">
                                        <span className="text-[10px] font-semibold tracking-[0.16em] text-gray-400 uppercase">
                                            6 Services
                                        </span>
                                        <Link
                                            href={pillar.exploreHref}
                                            className="text-xs font-semibold text-[#60A5FA] transition-colors hover:text-[#93C5FD]"
                                        >
                                            Explore →
                                        </Link>
                                    </div>

                                    <div className="grid grid-cols-2 gap-2">
                                        {pillar.services.map((service) => (
                                            <Link
                                                key={service.title}
                                                href={service.href}
                                                className="flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-2 transition-colors duration-200 hover:border-[#2563EB]"
                                            >
                                                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#2563EB]/25 bg-[#2563EB]/15 text-[#60A5FA]">
                                                    {service.icon}
                                                </span>
                                                <span className="truncate text-[11px] font-medium text-gray-200">
                                                    {service.title}
                                                </span>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        );
                    })}

                    {/* 4TH COLUMN: CTA CARD */}
                    <div className="relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-white/[0.09] bg-gradient-to-bl from-[#2563EB]/[0.16] via-[#0B0F17] to-[#0B0F17] p-6">
                        {/* Ambient Blue Glow */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -top-12 -right-12 h-48 w-48 rounded-full bg-[#2563EB]/20 blur-3xl"
                        />

                        {/* Top Overlapping Icons */}
                        <div className="relative z-10 flex items-center -space-x-2">
                            {PILLARS.map((pillar) => (
                                <span
                                    key={pillar.id}
                                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#2563EB]/35 bg-[#0F172A] text-[#60A5FA] ring-2 ring-[#0B0F17]"
                                >
                                    {pillar.icon}
                                </span>
                            ))}
                        </div>

                        {/* Bottom Copy + Buttons */}
                        <div className="relative z-10 mt-12">
                            <p className="text-[10px] font-semibold tracking-[0.16em] text-[#60A5FA] uppercase">
                                Not sure where to start?
                            </p>

                            <h3 className="font-heading mt-2 text-2xl leading-tight font-bold text-white">
                                Start with a free AI audit.
                            </h3>

                            <p className="mt-2.5 text-xs leading-relaxed text-gray-400">
                                We will show you which AI pillar moves the needle first for your
                                business, and the exact stack to build it.
                            </p>

                            <div className="mt-6 space-y-2.5">
                                <Link
                                    href="/audit"
                                    className="group font-heading flex w-full items-center justify-between rounded-full bg-[#2563EB] py-1.5 pr-1.5 pl-5 text-xs font-semibold text-white shadow-[0_6px_20px_rgba(37,99,235,0.35)] transition-colors duration-200 hover:bg-[#1D4ED8]"
                                >
                                    <span>Get a Free AI Audit</span>
                                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#2563EB]">
                                        <ArrowUpRight className="h-3.5 w-3.5" />
                                    </span>
                                </Link>

                                <Link
                                    href="/contact"
                                    className="font-heading flex w-full items-center justify-center rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-xs font-semibold text-white transition-colors duration-200 hover:border-[#2563EB] hover:text-[#60A5FA]"
                                >
                                    Book an AI Strategy Call
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}