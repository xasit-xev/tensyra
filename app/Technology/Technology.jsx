"use client";

import { useState } from "react";
import Link from "next/link";

const TECH_PILLARS = [
    {
        id: "genai",
        title: "Generative AI & LLMs",
        description:
            "Custom RAG copilots, tool-calling agents and domain-tuned LLMs built with OpenAI, Hugging Face and LangChain.",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
            </svg>
        ),
    },
    {
        id: "ml-dl",
        title: "Machine Learning & Deep Learning",
        description:
            "Production Neural Networks, Computer Vision and NLP models engineered with Python, PyTorch, TensorFlow and Keras.",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                <circle cx="5" cy="7" r="2" />
                <circle cx="5" cy="17" r="2" />
                <circle cx="12" cy="12" r="2" />
                <circle cx="19" cy="12" r="2" />
                <path d="M7 7l3 4M7 17l3-4M14 12h3" />
            </svg>
        ),
    },
    {
        id: "data",
        title: "Data Science & Predictive Pipelines",
        description:
            "Fast, clean ETL lakehouses, SQL analytics and forecasting models built on Pandas, NumPy and Scikit-learn for real-time decisions.",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                <rect x="3" y="4" width="18" height="13" rx="2" />
                <path d="M8 21h8M12 17v4" />
            </svg>
        ),
    },
    {
        id: "mlops",
        title: "AI Automation & MLOps",
        description:
            "End-to-end workflow automation, drift telemetry, GPU serving and private VPC deployment with enterprise guardrails.",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                <polygon points="12 2 2 7 12 12 22 7 12 2" />
                <polyline points="2 12 12 17 22 12" />
                <polyline points="2 17 12 22 22 17" />
            </svg>
        ),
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

export default function TechnologySection() {
    const [activeId, setActiveId] = useState("data");

    return (
        <section className="font-body relative w-full bg-black px-4 py-14 text-white lg:py-20">
            <div className="mx-auto max-w-6xl">
                <div className="relative overflow-hidden rounded-[30px] border border-white/[0.09] bg-[#0B0F17] p-7 sm:p-10 lg:p-12">
                    {/* Right-side Blue Ambient Glow */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1/2 -right-24 h-96 w-96 -translate-y-1/2 rounded-full bg-[#2563EB]/20 blur-3xl"
                    />

                    <div className="relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
                        {/* LEFT COLUMN */}
                        <div>
                            {/* Eyebrow Pill */}
                            <div className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/30 bg-[#2563EB]/10 px-3.5 py-1.5">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                                <span className="text-[11px] font-semibold tracking-[0.16em] text-[#93C5FD] uppercase">
                                    AI Engineering
                                </span>
                            </div>

                            {/* Heading */}
                            <h2 className="font-heading mt-5 text-3xl leading-[1.12] font-bold tracking-tight text-white sm:text-4xl lg:text-[40px]">
                                Intelligence Built on
                                <br />
                                <span className="text-[#3B82F6]">Real AI Technology</span>
                            </h2>

                            {/* Intro Paragraph */}
                            <p className="mt-4 max-w-md text-xs leading-relaxed text-gray-400 sm:text-sm">
                                Our in-house ML engineers build the models, LLM agents, data
                                pipelines and automations your business runs on—so intelligence
                                ships fast and scales reliably.
                            </p>

                            {/* 4 Interactive Selector Cards */}
                            <div className="mt-6 space-y-2.5">
                                {TECH_PILLARS.map((item) => {
                                    const isActive = item.id === activeId;
                                    return (
                                        <button
                                            key={item.id}
                                            type="button"
                                            onClick={() => setActiveId(item.id)}
                                            className={`group relative flex w-full cursor-pointer items-start justify-between gap-3 overflow-hidden rounded-2xl border p-4 text-left transition-colors duration-200 ${isActive
                                                    ? "border-[#2563EB] bg-[#0F172A]"
                                                    : "border-white/[0.08] bg-white/[0.03] hover:border-[#2563EB]"
                                                }`}
                                        >
                                            <div className="flex items-start gap-3.5">
                                                <span
                                                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${isActive
                                                            ? "border-[#2563EB] bg-[#2563EB] text-white"
                                                            : "border-[#2563EB]/25 bg-[#2563EB]/10 text-[#60A5FA] group-hover:border-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white"
                                                        }`}
                                                >
                                                    {item.icon}
                                                </span>

                                                <div>
                                                    <div className="font-heading text-sm font-semibold text-white">
                                                        {item.title}
                                                    </div>
                                                    {isActive && (
                                                        <p className="mt-1.5 text-xs leading-relaxed text-gray-400">
                                                            {item.description}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>

                                            <span
                                                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors ${isActive
                                                        ? "bg-[#2563EB] text-white"
                                                        : "border border-white/10 bg-white/[0.04] text-gray-400"
                                                    }`}
                                            >
                                                {isActive ? (
                                                    <svg
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        strokeWidth="2.2"
                                                        className="h-3.5 w-3.5"
                                                    >
                                                        <path d="M5 12h14" />
                                                        <path d="m13 6 6 6-6 6" />
                                                    </svg>
                                                ) : (
                                                    <ArrowUpRight className="h-3 w-3" />
                                                )}
                                            </span>

                                            {isActive && (
                                                <span
                                                    aria-hidden="true"
                                                    className="absolute bottom-0 left-4 h-[2px] w-28 rounded-full bg-[#2563EB]"
                                                />
                                            )}
                                        </button>
                                    );
                                })}
                            </div>

                            {/* CTA Buttons */}
                            <div className="mt-7 flex flex-wrap items-center gap-3">
                                <Link
                                    href="/audit"
                                    className="font-heading inline-flex items-center rounded-full bg-[#2563EB] px-6 py-3 text-xs font-semibold text-white shadow-[0_6px_20px_rgba(37,99,235,0.35)] transition-colors duration-200 hover:bg-[#1D4ED8] sm:text-sm"
                                >
                                    Get a Free AI Audit
                                </Link>

                                <Link
                                    href="/services"
                                    className="font-heading inline-flex items-center rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-xs font-semibold text-white transition-colors duration-200 hover:border-[#2563EB] hover:text-[#60A5FA] sm:text-sm"
                                >
                                    Explore AI &amp; Automation
                                </Link>
                            </div>
                        </div>

                        {/* RIGHT COLUMN: LAYERED AI ARCHITECTURE DIAGRAM */}
                        <div className="relative flex min-h-[380px] items-center justify-center sm:min-h-[420px]">
                            {/* Concentric Blue Orbit Rings */}
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute h-[340px] w-[340px] rounded-full border border-[#2563EB]/20 sm:h-[400px] sm:w-[400px]"
                            />
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute h-[230px] w-[230px] rounded-full border border-[#2563EB]/15 sm:h-[270px] sm:w-[270px]"
                            />

                            {/* Main Architecture Canvas */}
                            <div className="relative w-full max-w-[460px]">
                                {/* Top-Left Floating Pill (ML & Deep Learning) */}
                                <div
                                    className={`absolute -top-4 left-4 z-30 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-medium shadow-lg transition-colors duration-200 ${activeId === "ml-dl"
                                            ? "border-[#2563EB] bg-[#2563EB] text-white"
                                            : "border-white/15 bg-[#0F172A] text-gray-200"
                                        }`}
                                >
                                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15 text-[9px] font-bold text-[#93C5FD]">
                                        PT
                                    </span>
                                    <span>PyTorch &amp; TensorFlow</span>
                                </div>

                                {/* Top-Right Floating Pill (Data Science) */}
                                <div
                                    className={`absolute -top-1 right-2 z-30 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-medium shadow-lg transition-colors duration-200 ${activeId === "data"
                                            ? "border-[#2563EB] bg-[#2563EB] text-white"
                                            : "border-white/15 bg-[#111827] text-gray-200"
                                        }`}
                                >
                                    <span className="h-2 w-2 rounded-full bg-[#60A5FA]" />
                                    <span>Python + Pandas</span>
                                </div>

                                {/* Center Model Studio Browser Card */}
                                <div className="relative z-10 w-[86%] rounded-2xl border border-[#2563EB]/55 bg-[#0A0F1C] p-4 shadow-[0_20px_50px_rgba(0,0,0,0.75)]">
                                    {/* Browser Top Bar */}
                                    <div className="flex items-center gap-3 border-b border-white/[0.08] pb-2.5">
                                        <div className="flex items-center gap-1">
                                            <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
                                            <span className="h-2 w-2 rounded-full bg-white/25" />
                                            <span className="h-2 w-2 rounded-full bg-white/25" />
                                        </div>
                                        <div className="flex-1 rounded-full bg-white/[0.05] px-3 py-0.5 text-[10px] text-gray-400">
                                            studio.tensyra.ai
                                        </div>
                                    </div>

                                    {/* Studio Body */}
                                    <div className="mt-4 grid grid-cols-[1.2fr_0.8fr] gap-3">
                                        <div className="py-2">
                                            <div className="h-1.5 w-10 rounded-full bg-[#2563EB]" />
                                            <div className="font-heading mt-3 text-base leading-snug font-bold text-white sm:text-lg">
                                                Neural pipeline is live
                                            </div>
                                            <div className="mt-2.5 space-y-1.5">
                                                <div className="h-1.5 w-4/5 rounded-full bg-white/15" />
                                                <div className="h-1.5 w-3/5 rounded-full bg-white/10" />
                                            </div>
                                            <span className="mt-4 inline-flex rounded-full bg-[#2563EB] px-3.5 py-1.5 text-[10px] font-semibold text-white">
                                                Deploy Model
                                            </span>
                                        </div>

                                        <div className="space-y-2">
                                            <div className="flex h-16 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.04] text-[10px] font-semibold text-[#60A5FA]">
                                                Keras CNN
                                            </div>
                                            <div className="flex h-14 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.03] text-[10px] text-gray-400">
                                                SQL Vectors
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Overlapping Mobile AI Copilot Card (Right) */}
                                <div className="relative z-20 mt-4 ml-auto w-[62%] rounded-2xl border border-white/15 bg-[#0F172A] p-3 shadow-[0_24px_48px_rgba(0,0,0,0.85)] sm:absolute sm:top-14 sm:right-0 sm:mt-0 sm:w-[205px]">
                                    <div className="flex items-center justify-between text-[9px] text-gray-400">
                                        <span>9:41</span>
                                        <span className="h-1.5 w-8 rounded-full bg-white/20" />
                                        <span>5G</span>
                                    </div>

                                    <div className="mt-2.5 flex items-center gap-2 border-b border-white/[0.08] pb-2">
                                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#2563EB] text-[9px] font-bold text-white">
                                            AI
                                        </span>
                                        <div>
                                            <div className="font-heading text-[10px] font-semibold text-white">
                                                AI Assistant
                                            </div>
                                            <div className="text-[9px] text-[#60A5FA]">
                                                Online · replies instantly
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-2.5 space-y-2">
                                        <div className="ml-auto w-fit rounded-xl bg-[#2563EB] px-2.5 py-1.5 text-[9px] text-white">
                                            Forecast churn &amp; trigger alerts?
                                        </div>
                                        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2 text-[9px] leading-relaxed text-gray-300">
                                            Done! Scikit-learn ran on SQL warehouse (98.4% accuracy).
                                        </div>
                                    </div>

                                    <div className="mt-2.5 grid grid-cols-3 gap-1 text-center text-[8px] font-semibold">
                                        <span className="rounded-full bg-[#2563EB] py-1 text-white">
                                            Deploy
                                        </span>
                                        <span className="rounded-full border border-white/10 bg-white/[0.04] py-1 text-gray-300">
                                            Metrics
                                        </span>
                                        <span className="rounded-full border border-white/10 bg-white/[0.04] py-1 text-gray-300">
                                            Logs
                                        </span>
                                    </div>
                                </div>

                                {/* Center Floating Pill (GenAI & LLMs) */}
                                <div
                                    className={`relative z-30 mt-3 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-medium shadow-lg transition-colors duration-200 sm:absolute sm:top-44 sm:left-40 sm:mt-0 ${activeId === "genai"
                                            ? "border-[#2563EB] bg-[#2563EB] text-white"
                                            : "border-white/15 bg-[#111827] text-gray-200"
                                        }`}
                                >
                                    <span className="h-2 w-2 rounded-full bg-[#60A5FA]" />
                                    <span>OpenAI &amp; LangChain</span>
                                </div>

                                {/* Bottom-Left Telemetry Card */}
                                <div className="relative z-20 mt-4 w-full max-w-[215px] rounded-2xl border border-white/10 bg-[#0F172A]/95 p-3.5 shadow-xl backdrop-blur-md sm:-mt-2">
                                    <div className="flex items-center gap-1.5 text-[10px] font-semibold text-gray-300">
                                        <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
                                        <span>Model Telemetry</span>
                                    </div>

                                    <div className="mt-2.5 space-y-2 text-[10px]">
                                        {[
                                            { label: "Data Ingested", val: "92k", w: "86%", bar: "bg-[#2563EB]" },
                                            { label: "Validated", val: "54k", w: "64%", bar: "bg-[#3B82F6]" },
                                            { label: "Automated", val: "28k", w: "42%", bar: "bg-[#60A5FA]" },
                                        ].map((row) => (
                                            <div key={row.label}>
                                                <div className="flex justify-between text-gray-400">
                                                    <span>{row.label}</span>
                                                    <span className="font-semibold text-white">
                                                        {row.val}
                                                    </span>
                                                </div>
                                                <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                                                    <div
                                                        style={{ width: row.w }}
                                                        className={`h-full rounded-full ${row.bar}`}
                                                    />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Bottom-Right Floating Pill (MLOps) */}
                                <div
                                    className={`relative z-30 mt-3 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-medium shadow-lg transition-colors duration-200 sm:absolute sm:right-4 sm:bottom-2 sm:mt-0 ${activeId === "mlops"
                                            ? "border-[#2563EB] bg-[#2563EB] text-white"
                                            : "border-white/15 bg-[#111827] text-gray-200"
                                        }`}
                                >
                                    <span className="h-2 w-2 rounded-full bg-[#60A5FA]" />
                                    <span>MLOps &amp; Guardrails</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}