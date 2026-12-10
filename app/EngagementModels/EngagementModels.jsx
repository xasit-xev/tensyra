"use client";

import { useState } from "react";
import Link from "next/link";

const MODELS = [
    {
        id: "M1",
        index: "01",
        title: "AI Growth Retainer",
        shortDesc: "Ongoing ML engineering, LLMs & MLOps with a dedicated team",
        billingPill: "Monthly",
        tag: "Retainer",
        bestFor: "Teams scaling continuous AI models, RAG pipelines & automation",
        billing: "Monthly",
        typicalStart: "2 weeks",
        fullDesc:
            "Continuous AI, Machine Learning and automation engineering with a dedicated cross-functional squad.",
        included: [
            "Model training, LLMs, RAG & AI Automation sprints",
            "Weekly accuracy, drift & inference-cost optimization",
            "A dedicated Principal AI Architect",
        ],
        steps: [
            "Data & AI Audit",
            "90-Day Model Roadmap",
            "Bi-weekly Production Releases",
        ],
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                <path d="M3 3v5h5" />
                <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
                <path d="M16 16h5v5" />
            </svg>
        ),
    },
    {
        id: "M2",
        index: "02",
        title: "Fixed-Scope AI Project",
        shortDesc: "Custom LLM apps, Computer Vision or predictive models end-to-end",
        billingPill: "Per project",
        tag: "Project",
        bestFor: "Defined deliverables like an NLP engine, RAG copilot or ETL lakehouse",
        billing: "Milestone-based",
        typicalStart: "1–2 weeks",
        fullDesc:
            "Scoped AI builds with clear acceptance benchmarks, clean code and full production handoff.",
        included: [
            "Full build in Python, PyTorch, TensorFlow & SQL",
            "Evaluation benchmarks, guardrails & API docs",
            "100% source code & model weights ownership",
        ],
        steps: [
            "Technical Discovery & Spec",
            "Model Build & Evaluation",
            "Deployment & Team Handoff",
        ],
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                <polygon points="12 2 2 7 12 12 22 7 12 2" />
                <polyline points="2 12 12 17 22 12" />
                <polyline points="2 17 12 22 22 17" />
            </svg>
        ),
    },
    {
        id: "M3",
        index: "03",
        title: "Outcome-Linked AI",
        shortDesc: "AI Automation & predictive systems tied to measurable KPI targets",
        billingPill: "KPI-tied",
        tag: "Performance",
        bestFor: "Enterprises targeting clear cost reduction, throughput or accuracy gains",
        billing: "Base + KPI milestone",
        typicalStart: "2–3 weeks",
        fullDesc:
            "Production Predictive Analytics and autonomous AI agents aligned directly with operational KPIs.",
        included: [
            "Predictive Analytics, forecasting & risk scoring",
            "Autonomous LangChain & OpenAI workflow agents",
            "Live attribution & business-impact telemetry",
        ],
        steps: [
            "Baseline KPI Audit",
            "Pilot Model Deployment",
            "Scale & KPI Optimization",
        ],
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                <circle cx="12" cy="12" r="9" />
                <circle cx="12" cy="12" r="5" />
                <circle cx="12" cy="12" r="1.5" fill="currentColor" />
            </svg>
        ),
    },
    {
        id: "M4",
        index: "04",
        title: "Dedicated AI Pod",
        shortDesc: "Your embedded squad of ML engineers, data scientists & MLOps",
        billingPill: "Per seat",
        tag: "Embedded",
        bestFor: "Product teams expanding internal AI capacity without hiring delays",
        billing: "Monthly per pod",
        typicalStart: "1–2 weeks",
        fullDesc:
            "Senior Machine Learning, Deep Learning and Data Science talent embedded directly into your sprints.",
        included: [
            "PyTorch, Hugging Face, Keras & Pandas specialists",
            "Direct Slack, GitHub & daily sprint integration",
            "Flexible scaling up or down each quarter",
        ],
        steps: [
            "Pod Matching & Onboarding",
            "Embedded Daily Standups",
            "Continuous Model Shipping",
        ],
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
        ),
    },
    {
        id: "M5",
        index: "05",
        title: "Enterprise AI Partner",
        shortDesc: "White-label AI engineering & private model hosting for partners",
        billingPill: "Custom",
        tag: "Partner",
        bestFor: "Consultancies & SaaS platforms shipping private AI capabilities",
        billing: "Custom SLA",
        typicalStart: "2 weeks",
        fullDesc:
            "Co-delivery and private VPC deployment of LLMs, Neural Networks and analytics under your brand.",
        included: [
            "Private VPC / on-prem LLM & Neural Network hosting",
            "Custom Scikit-learn, NumPy & SQL data pipelines",
            "Dedicated solutions architect & SLA support",
        ],
        steps: [
            "Partner Architecture Review",
            "Sandbox & Security Sign-off",
            "Co-branded Production Rollout",
        ],
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                <rect x="4" y="3" width="16" height="18" rx="1.5" />
                <path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1M10 21v-3h4v3" />
            </svg>
        ),
    },
];

const INCLUDED_IN_EVERY_MODEL = [
    {
        label: "Named AI lead",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5">
                <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
            </svg>
        ),
    },
    {
        label: "Shared live telemetry",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5">
                <path d="M3 3v18h18" />
                <path d="m7 14 4-4 3 3 6-6" />
            </svg>
        ),
    },
    {
        label: "Weekly sprint update",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
            </svg>
        ),
    },
    {
        label: "NDA on request",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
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

export default function EngagementModelsSection() {
    const [activeId, setActiveId] = useState("M1");
    const activeModel = MODELS.find((m) => m.id === activeId) || MODELS[0];

    return (
        <section className="font-body relative w-full bg-black px-4 py-16 text-white lg:py-24">
            <div className="mx-auto max-w-6xl">
                {/* HEADER ROW */}
                <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
                    <div>
                        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                            <span className="text-[11px] font-semibold tracking-[0.16em] text-gray-300 uppercase">
                                Engagement Models
                            </span>
                        </div>

                        <h2 className="font-heading mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[42px]">
                            Work with us{" "}
                            <span className="text-[#3B82F6]">your way</span>
                        </h2>
                    </div>

                    <p className="max-w-sm text-xs leading-relaxed text-gray-400 sm:text-sm">
                        Five ways to work together on AI &amp; data. Combine or switch models
                        as you grow; scope and pricing are always confirmed in a written
                        proposal.
                    </p>
                </div>




                {/* MAIN INTERACTIVE GRID */}
                <div className="mt-10 grid grid-cols-1 items-start gap-5 lg:grid-cols-[0.82fr_1.18fr]">
                    {/* LEFT: 5 MODEL SELECTORS */}
                    <div className="flex flex-col gap-2.5">
                        {MODELS.map((model) => {
                            const isActive = model.id === activeModel.id;
                            return (
                                <button
                                    key={model.id}
                                    type="button"
                                    onClick={() => setActiveId(model.id)}
                                    className={`group relative flex w-full cursor-pointer items-center justify-between gap-3 overflow-hidden rounded-2xl border p-3.5 text-left transition-colors duration-200 ${isActive
                                        ? "border-[#2563EB] bg-[#0F172A]"
                                        : "border-white/[0.08] bg-[#0B0F17] hover:border-[#2563EB]"
                                        }`}
                                >
                                    <div className="flex min-w-0 items-center gap-3.5">
                                        <span
                                            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${isActive
                                                ? "border-[#2563EB] bg-[#2563EB] text-white"
                                                : "border-[#2563EB]/25 bg-[#2563EB]/10 text-[#60A5FA] group-hover:border-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white"
                                                }`}
                                        >
                                            {model.icon}
                                        </span>

                                        <div className="min-w-0">
                                            <div className="flex items-center gap-2">
                                                <span className="font-mono text-[10px] font-bold text-[#60A5FA]">
                                                    {model.id}
                                                </span>
                                                <span className="font-heading truncate text-sm font-semibold text-white">
                                                    {model.title}
                                                </span>
                                            </div>
                                            <p className="mt-0.5 truncate text-xs text-gray-400">
                                                {model.shortDesc}
                                            </p>
                                        </div>
                                    </div>

                                    <span
                                        className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${isActive
                                            ? "bg-[#2563EB] text-white"
                                            : "border border-white/10 bg-white/[0.04] text-gray-400"
                                            }`}
                                    >
                                        {model.billingPill}
                                    </span>

                                    {/* Bottom Active Accent Line */}
                                    {isActive && (
                                        <span
                                            aria-hidden="true"
                                            className="absolute bottom-0 left-4 h-[2px] w-24 rounded-full bg-[#2563EB]"
                                        />
                                    )}
                                </button>
                            );
                        })}
                    </div>
                    {/* RIGHT: ACTIVE MODEL DETAIL PANEL */}
                    <div className="relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-white/[0.09] bg-gradient-to-bl from-[#2563EB]/[0.16] via-[#0B0F17] to-[#0B0F17] p-6 sm:p-8">
                        {/* Large Blue Watermark Index */}
                        <span
                            aria-hidden="true"
                            className="font-heading pointer-events-none absolute -top-3 right-6 text-7xl font-bold text-[#2563EB]/15 select-none sm:text-8xl"
                        >
                            {activeModel.index}
                        </span>

                        <div className="relative z-10">
                            {/* Top Meta */}
                            <div className="flex flex-wrap items-center gap-3 pr-16">
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2563EB]/30 bg-[#2563EB]/15 px-3 py-1 text-xs font-medium text-[#93C5FD]">
                                    <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
                                    <span>{activeModel.tag}</span>
                                </span>
                                <span className="text-xs text-gray-400">
                                    Best for: {activeModel.bestFor}
                                </span>
                            </div>

                            {/* Title & Full Description */}
                            <h3 className="font-heading mt-5 text-2xl font-bold text-white sm:text-3xl">
                                {activeModel.title}
                            </h3>
                            <p className="mt-1.5 text-sm text-gray-400">
                                {activeModel.fullDesc}
                            </p>

                            {/* Billing & Typical Start Cards */}
                            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                                <div className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-3">
                                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#2563EB]/25 bg-[#2563EB]/15 text-[#60A5FA]">
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                                            <rect x="3" y="5" width="18" height="14" rx="2" />
                                            <path d="M3 10h18" />
                                        </svg>
                                    </span>
                                    <div>
                                        <div className="text-[11px] text-gray-400">Billing</div>
                                        <div className="font-heading text-sm font-semibold text-white">
                                            {activeModel.billing}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-3">
                                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#2563EB]/25 bg-[#2563EB]/15 text-[#60A5FA]">
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                                            <circle cx="12" cy="12" r="9" />
                                            <path d="M12 7v5l3 2" />
                                        </svg>
                                    </span>
                                    <div>
                                        <div className="text-[11px] text-gray-400">Typical start</div>
                                        <div className="font-heading text-sm font-semibold text-white">
                                            {activeModel.typicalStart}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* What's Included + How It Runs */}
                            <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
                                <div>
                                    <p className="text-[11px] font-semibold tracking-[0.16em] text-gray-400 uppercase">
                                        What&apos;s Included
                                    </p>
                                    <ul className="mt-3.5 space-y-3">
                                        {activeModel.included.map((point) => (
                                            <li key={point} className="flex items-start gap-2.5">
                                                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2563EB]/20 text-[#60A5FA]">
                                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="h-3 w-3">
                                                        <path d="m5 12 4.5 4.5L19 7" />
                                                    </svg>
                                                </span>
                                                <span className="text-xs leading-relaxed text-gray-300 sm:text-[13px]">
                                                    {point}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div>
                                    <p className="text-[11px] font-semibold tracking-[0.16em] text-gray-400 uppercase">
                                        How It Runs
                                    </p>
                                    <ol className="mt-3.5 space-y-3">
                                        {activeModel.steps.map((step, idx) => (
                                            <li key={step} className="flex items-center gap-2.5">
                                                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2563EB] font-mono text-[10px] font-bold text-white">
                                                    {idx + 1}
                                                </span>
                                                <span className="text-xs font-medium text-white sm:text-[13px]">
                                                    {step}
                                                </span>
                                            </li>
                                        ))}
                                    </ol>
                                </div>
                            </div>
                        </div>

                        {/* CTA Buttons */}
                        <div className="relative z-10 mt-8 flex flex-wrap items-center gap-3">
                            <Link
                                href={`/contact?model=${activeModel.id.toLowerCase()}`}
                                className="group font-heading inline-flex items-center gap-3 rounded-full bg-[#2563EB] py-1.5 pr-1.5 pl-5 text-sm font-medium text-white shadow-[0_6px_20px_rgba(37,99,235,0.35)] transition-colors duration-200 hover:bg-[#1D4ED8]"
                            >
                                <span>Discuss this model</span>
                                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#2563EB]">
                                    <ArrowUpRight className="h-3.5 w-3.5" />
                                </span>
                            </Link>

                            <Link
                                href="/pricing"
                                className="font-heading inline-flex items-center rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-medium text-white transition-colors duration-200 hover:border-[#2563EB] hover:text-[#60A5FA]"
                            >
                                See pricing
                            </Link>
                        </div>
                    </div>
                </div>

                {/* BOTTOM STRIP: EVERY MODEL INCLUDES */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#0B0F17] px-6 py-3.5 sm:rounded-full">
                    <span className="font-heading text-xs font-semibold text-white">
                        Every model includes
                    </span>

                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                        {INCLUDED_IN_EVERY_MODEL.map((item) => (
                            <div
                                key={item.label}
                                className="flex items-center gap-2 text-xs text-gray-300"
                            >
                                <span className="text-[#60A5FA]">{item.icon}</span>
                                <span>{item.label}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* FOOTNOTE */}
                <p className="mt-4 text-center text-[11px] text-gray-500">
                    *Typical terms. Scope, timelines and pricing are confirmed in a written
                    proposal.
                </p>
            </div>
        </section>
    );
}