"use client";

import { useState } from "react";
import Link from "next/link";

const WORKFLOW_STEPS = [
    {
        id: 1,
        title: "Audit",
        description:
            "We inspect your SQL databases, data quality, existing pipelines and latency bottlenecks to pinpoint high-ROI AI opportunities.",
        windowTitle: "Data & AI audit",
        windowSubtitle: "Week 1 · 4 readiness checks",
        footerNote: "Data quality and security readiness verified before modeling.",
        rows: [
            {
                title: "SQL & Warehouse Schema",
                meta: "Pandas + NumPy profiling",
                status: "Passed",
                done: true,
            },
            {
                title: "Baseline ML Benchmarks",
                meta: "Scikit-learn evaluation",
                status: "Passed",
                done: true,
            },
            {
                title: "LLM & RAG Opportunity Map",
                meta: "OpenAI + LangChain scope",
                status: "In review",
                done: false,
            },
            {
                title: "PII & VPC Guardrails",
                meta: "Enterprise security check",
                status: "Scheduled",
                done: false,
            },
        ],
    },
    {
        id: 2,
        title: "Architecture",
        description:
            "We design the model stack, feature stores, evaluation benchmarks and deployment topology in a clear 90-day engineering plan.",
        windowTitle: "Model architecture",
        windowSubtitle: "Week 2 · 4 specs locked",
        footerNote: "Accuracy, latency and compute targets signed off before build.",
        rows: [
            {
                title: "Feature Engineering ETL",
                meta: "Python + Pandas + SQL",
                status: "Approved",
                done: true,
            },
            {
                title: "Deep Learning Backbone",
                meta: "PyTorch + TensorFlow + Keras",
                status: "Approved",
                done: true,
            },
            {
                title: "NLP & Vector Indexing",
                meta: "Hugging Face Transformers",
                status: "In review",
                done: false,
            },
            {
                title: "CI/CD & Drift Telemetry",
                meta: "Automated eval gates",
                status: "Scheduled",
                done: false,
            },
        ],
    },
    {
        id: 3,
        title: "Deploy",
        description:
            "ML models, LLM agents, RAG search and AI automations go live, with accuracy, latency and guardrails verified first.",
        windowTitle: "Production launch",
        windowSubtitle: "Week 3 · 4 AI systems going live",
        footerNote: "Accuracy, latency and guardrails verified on all models before launch.",
        rows: [
            {
                title: "Enterprise RAG Copilot",
                meta: "OpenAI + LangChain · Grounded",
                status: "Live",
                done: true,
            },
            {
                title: "Vision Defect Detection",
                meta: "PyTorch + Computer Vision · 18ms",
                status: "Live",
                done: true,
            },
            {
                title: "Multilingual Support NLP",
                meta: "Hugging Face · Evaluation",
                status: "In review",
                done: false,
            },
            {
                title: "Predictive Churn Engine",
                meta: "Scikit-learn + SQL · Automated",
                status: "Scheduled",
                done: false,
            },
        ],
    },
    {
        id: 4,
        title: "Scale",
        description:
            "We monitor live data drift, retrain on fresh SQL streams, optimize GPU inference cost and expand AI automation across teams.",
        windowTitle: "Continuous scaling",
        windowSubtitle: "Ongoing · 4 optimization loops",
        footerNote: "Weekly model telemetry and ROI reviews across USA, Dubai & Pakistan.",
        rows: [
            {
                title: "Automated Drift Retraining",
                meta: "PyTorch + Keras pipelines",
                status: "Active",
                done: true,
            },
            {
                title: "GPU & Token Cost Tuning",
                meta: "Quantized inference · -38% cost",
                status: "Active",
                done: true,
            },
            {
                title: "Multi-Agent Expansion",
                meta: "LangChain workflow pods",
                status: "In review",
                done: false,
            },
            {
                title: "Executive ROI Telemetry",
                meta: "Live SQL & Python dashboards",
                status: "Scheduled",
                done: false,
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

export default function HowWeWorkSection() {
    const [activeStepId, setActiveStepId] = useState(3);
    const activeStep =
        WORKFLOW_STEPS.find((s) => s.id === activeStepId) || WORKFLOW_STEPS[2];

    return (
        <section className="font-body relative w-full bg-black px-4 py-14 text-white lg:py-20">
            <div className="mx-auto max-w-6xl">
                <div className="relative overflow-hidden rounded-[30px] border border-white/[0.09] bg-[#0B0F17] p-7 sm:p-10 lg:p-12">
                    {/* Top-Right Ambient Blue Glow */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#2563EB]/20 blur-3xl"
                    />

                    {/* HEADER ROW */}
                    <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                        <div>
                            <div className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/30 bg-[#2563EB]/10 px-3.5 py-1.5">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                                <span className="text-[11px] font-semibold tracking-[0.16em] text-[#93C5FD] uppercase">
                                    How We Work
                                </span>
                            </div>

                            <h2 className="font-heading mt-5 text-3xl leading-[1.12] font-bold tracking-tight text-white sm:text-4xl lg:text-[42px]">
                                Audit, architect,
                                <br />
                                deploy,{" "}
                                <span className="text-[#3B82F6]">then scale</span>
                            </h2>
                        </div>

                        <p className="max-w-md text-xs leading-relaxed text-gray-400 sm:text-sm">
                            A simple, repeatable engineering process: we find what holds your
                            data back, design a model roadmap with clear benchmarks, deploy fast
                            and keep scaling what works.
                        </p>
                    </div>

                    {/* MAIN 2-COLUMN BODY */}
                    <div className="relative z-10 mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-10">
                        {/* LEFT: 4 INTERACTIVE STEPS */}
                        <div className="space-y-3">
                            {WORKFLOW_STEPS.map((step) => {
                                const isActive = step.id === activeStep.id;
                                const isCompleted = step.id < activeStep.id;

                                if (isActive) {
                                    return (
                                        <div
                                            key={step.id}
                                            className="relative overflow-hidden rounded-2xl border border-[#2563EB] bg-[#0F172A] p-5"
                                        >
                                            <div className="flex items-start gap-3.5">
                                                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#2563EB] font-mono text-xs font-bold text-white">
                                                    {step.id}
                                                </span>

                                                <div>
                                                    <h3 className="font-heading text-sm font-semibold text-white">
                                                        {step.title}
                                                    </h3>
                                                    <p className="mt-1.5 text-xs leading-relaxed text-gray-300">
                                                        {step.description}
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Bottom Accent Line */}
                                            <span
                                                aria-hidden="true"
                                                className="absolute bottom-0 left-4 h-[2px] w-28 rounded-full bg-[#2563EB]"
                                            />
                                        </div>
                                    );
                                }

                                return (
                                    <button
                                        key={step.id}
                                        type="button"
                                        onClick={() => setActiveStepId(step.id)}
                                        className="flex w-full cursor-pointer items-center gap-3.5 rounded-2xl border border-transparent px-5 py-3 text-left transition-colors duration-200 hover:border-[#2563EB]"
                                    >
                                        {isCompleted ? (
                                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#2563EB]/35 bg-[#2563EB]/15 text-[#60A5FA]">
                                                <svg
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2.2"
                                                    className="h-3.5 w-3.5"
                                                >
                                                    <path d="m5 12 4.5 4.5L19 7" />
                                                </svg>
                                            </span>
                                        ) : (
                                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] font-mono text-xs font-semibold text-gray-400">
                                                {step.id}
                                            </span>
                                        )}

                                        <span
                                            className={`font-heading text-sm font-medium ${isCompleted ? "text-gray-200" : "text-gray-400"
                                                }`}
                                        >
                                            {step.title}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>

                        {/* RIGHT: WINDOW PREVIEW + CTA */}
                        <div>
                            {/* Window Frame */}
                            <div className="rounded-2xl border border-white/10 bg-[#0F172A]/85 p-3 shadow-[0_20px_50px_rgba(0,0,0,0.7)]">
                                {/* Chrome Bar */}
                                <div className="flex items-center gap-3 px-1 pb-2.5">
                                    <div className="flex items-center gap-1.5">
                                        <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
                                        <span className="h-2 w-2 rounded-full bg-white/25" />
                                        <span className="h-2 w-2 rounded-full bg-white/25" />
                                    </div>
                                    <span className="text-[11px] font-medium text-gray-400">
                                        Step {activeStep.id} of 4 · {activeStep.title}
                                    </span>
                                </div>

                                {/* Inner Panel */}
                                <div className="rounded-xl border border-white/[0.08] bg-[#090D16] p-5">
                                    <div className="flex items-start justify-between gap-3">
                                        <div>
                                            <h3 className="font-heading text-sm font-bold text-white">
                                                {activeStep.windowTitle}
                                            </h3>
                                            <p className="mt-0.5 text-[11px] text-gray-400">
                                                {activeStep.windowSubtitle}
                                            </p>
                                        </div>

                                        <span className="font-heading flex h-7 w-7 items-center justify-center rounded-md border border-white/15 bg-black text-xs font-bold text-[#60A5FA]">
                                            T
                                        </span>
                                    </div>

                                    {/* 4 Status Rows */}
                                    <div className="mt-4 space-y-2.5">
                                        {activeStep.rows.map((row) => (
                                            <div
                                                key={row.title}
                                                className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] px-3.5 py-2.5"
                                            >
                                                <div className="flex min-w-0 items-center gap-3">
                                                    {row.done ? (
                                                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-white">
                                                            <svg
                                                                viewBox="0 0 24 24"
                                                                fill="none"
                                                                stroke="currentColor"
                                                                strokeWidth="2.4"
                                                                className="h-3 w-3"
                                                            >
                                                                <path d="m5 12 4.5 4.5L19 7" />
                                                            </svg>
                                                        </span>
                                                    ) : (
                                                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#2563EB]/50 bg-[#2563EB]/10">
                                                            <span className="h-1.5 w-1.5 rounded-full bg-[#60A5FA]" />
                                                        </span>
                                                    )}

                                                    <div className="min-w-0">
                                                        <div className="font-heading truncate text-xs font-semibold text-white">
                                                            {row.title}
                                                        </div>
                                                        <div className="truncate text-[10px] text-gray-400">
                                                            {row.meta}
                                                        </div>
                                                    </div>
                                                </div>

                                                <span
                                                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${row.done
                                                            ? "border border-[#2563EB]/30 bg-[#2563EB]/20 text-[#93C5FD]"
                                                            : "border border-white/10 bg-white/[0.05] text-gray-300"
                                                        }`}
                                                >
                                                    {row.status}
                                                </span>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Bottom Verification Banner */}
                                    <div className="mt-3.5 flex items-center gap-2 rounded-xl border border-[#2563EB]/30 bg-[#2563EB]/10 px-3.5 py-2.5 text-[11px] text-[#93C5FD]">
                                        <svg
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            className="h-3.5 w-3.5 shrink-0 text-[#60A5FA]"
                                        >
                                            <path d="M3 3v18h18" />
                                            <path d="m7 14 4-4 3 3 5-5" />
                                        </svg>
                                        <span>{activeStep.footerNote}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Bottom CTA Row */}
                            <div className="mt-5 flex flex-wrap items-center gap-4">
                                <Link
                                    href="/audit"
                                    className="font-heading inline-flex items-center gap-3 rounded-full bg-[#2563EB] py-1.5 pr-1.5 pl-5 text-xs font-semibold text-white shadow-[0_6px_20px_rgba(37,99,235,0.35)] transition-colors duration-200 hover:bg-[#1D4ED8] sm:text-sm"
                                >
                                    <span>Start with a free AI audit</span>
                                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#2563EB]">
                                        <ArrowUpRight className="h-3.5 w-3.5" />
                                    </span>
                                </Link>

                                <span className="text-[11px] text-gray-400">
                                    No obligation · Sample screens shown
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}