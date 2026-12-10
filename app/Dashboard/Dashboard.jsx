"use client";

import { useState } from "react";
import Link from "next/link";

const CATEGORIES = [
    { id: "all", label: "All", count: 7 },
    { id: "llms", label: "LLMs", count: 2 },
    { id: "ml-vision", label: "ML & Vision", count: 3 },
    { id: "data", label: "Data", count: 2 },
];

const PIPELINES = [
    {
        id: "openai-agents",
        category: "llms",
        name: "OpenAI Agents",
        subtitle: "LangChain + RAG",
        compute: "$4,800",
        accuracy: "98.6%",
        latency: "320ms",
        valueGenerated: "$84,200",
        delta: "+45.16% in 12 wks",
        metricTitle: "Accuracy",
        trend: [22, 34, 30, 48, 44, 62, 58, 76, 70, 92],
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
            </svg>
        ),
    },
    {
        id: "pytorch-vision",
        category: "ml-vision",
        name: "PyTorch Vision",
        subtitle: "Detection + OCR",
        compute: "$3,600",
        accuracy: "99.1%",
        latency: "18ms",
        valueGenerated: "$68,500",
        delta: "+38.40% in 12 wks",
        metricTitle: "Precision",
        trend: [30, 38, 42, 40, 56, 61, 68, 72, 84, 94],
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z" />
                <circle cx="12" cy="12" r="3" />
            </svg>
        ),
    },
    {
        id: "huggingface-nlp",
        category: "llms",
        name: "Hugging Face NLP",
        subtitle: "Transformers + Search",
        compute: "$2,900",
        accuracy: "97.4%",
        latency: "42ms",
        valueGenerated: "$49,100",
        delta: "+34.20% in 12 wks",
        metricTitle: "F1 Score",
        trend: [18, 28, 35, 33, 47, 53, 60, 66, 78, 86],
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
        ),
    },
    {
        id: "tensorflow-ml",
        category: "ml-vision",
        name: "TensorFlow ML",
        subtitle: "Deep Learning + Keras",
        compute: "$2,400",
        accuracy: "95.8%",
        latency: "24ms",
        valueGenerated: "$36,800",
        delta: "+29.85% in 12 wks",
        metricTitle: "Accuracy",
        trend: [24, 30, 29, 44, 49, 55, 59, 69, 75, 83],
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                <circle cx="5" cy="7" r="2" />
                <circle cx="5" cy="17" r="2" />
                <circle cx="12" cy="12" r="2" />
                <circle cx="19" cy="12" r="2" />
                <path d="M7 7l3 4M7 17l3-4M14 12h3" />
            </svg>
        ),
    },
    {
        id: "scikit-forecast",
        category: "ml-vision",
        name: "Scikit-learn",
        subtitle: "Predictive Analytics",
        compute: "$1,600",
        accuracy: "94.5%",
        latency: "12ms",
        valueGenerated: "$24,600",
        delta: "+26.50% in 12 wks",
        metricTitle: "Lift",
        trend: [20, 26, 31, 38, 42, 49, 57, 63, 71, 80],
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                <path d="M3 17l6-6 4 4 8-8" />
                <path d="M17 7h4v4" />
            </svg>
        ),
    },
    {
        id: "pandas-etl",
        category: "data",
        name: "Python + Pandas",
        subtitle: "NumPy feature pipeline",
        compute: "$1,900",
        accuracy: "99.9%",
        latency: "85ms",
        valueGenerated: "$15,400",
        delta: "+52.00% in 12 wks",
        metricTitle: "Uptime",
        trend: [35, 42, 48, 55, 62, 69, 75, 82, 88, 95],
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
            </svg>
        ),
    },
    {
        id: "sql-lakehouse",
        category: "data",
        name: "SQL Lakehouse",
        subtitle: "Data Analytics & BI",
        compute: "$1,400",
        accuracy: "99.7%",
        latency: "19ms",
        valueGenerated: "$9,800",
        delta: "+41.30% in 12 wks",
        metricTitle: "Quality",
        trend: [28, 36, 41, 46, 54, 63, 68, 77, 83, 91],
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                <ellipse cx="12" cy="5" rx="9" ry="3" />
                <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
            </svg>
        ),
    },
];

function buildSmoothPath(values, width, height, padding = 10) {
    const min = Math.min(...values) - 8;
    const max = Math.max(...values) + 6;
    const innerW = width - padding * 2;
    const innerH = height - padding * 2;

    const pts = values.map((v, i) => {
        const x = padding + (i / (values.length - 1)) * innerW;
        const y = padding + innerH - ((v - min) / (max - min)) * innerH;
        return { x, y };
    });

    let line = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    for (let i = 1; i < pts.length; i++) {
        const prev = pts[i - 1];
        const curr = pts[i];
        const cx = ((prev.x + curr.x) / 2).toFixed(1);
        line += ` C ${cx} ${prev.y.toFixed(1)}, ${cx} ${curr.y.toFixed(1)}, ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}`;
    }

    const last = pts[pts.length - 1];
    const area = `${line} L ${last.x.toFixed(1)} ${height} L ${pts[0].x.toFixed(1)} ${height} Z`;

    return { line, area, last };
}

function MiniSparkline({ values, id }) {
    const { line, area } = buildSmoothPath(values, 84, 24, 3);
    const gradId = `spark-${id}`;

    return (
        <svg viewBox="0 0 84 24" className="h-6 w-20 overflow-visible" aria-hidden="true">
            <defs>
                <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563EB" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
                </linearGradient>
            </defs>
            <path d={area} fill={`url(#${gradId})`} />
            <path
                d={line}
                fill="none"
                stroke="#3B82F6"
                strokeWidth="1.6"
                strokeLinecap="round"
            />
        </svg>
    );
}

export default function DashboardPreviewSection() {
    const [activeCategory, setActiveCategory] = useState("all");
    const [selectedId, setSelectedId] = useState(PIPELINES[0].id);

    const visiblePipelines =
        activeCategory === "all"
            ? PIPELINES
            : PIPELINES.filter((p) => p.category === activeCategory);

    const activePipeline =
        visiblePipelines.find((p) => p.id === selectedId) ||
        visiblePipelines[0] ||
        PIPELINES[0];

    const chart = buildSmoothPath(activePipeline.trend, 320, 170, 14);

    return (
        <section className="font-body relative w-full bg-black px-4 py-16 text-white lg:py-24">
            <div className="mx-auto max-w-6xl">
                {/* CENTERED HEADER */}
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="font-heading text-3xl leading-[1.12] font-bold tracking-tight text-white sm:text-4xl lg:text-[42px]">
                        <span className="inline-flex items-center gap-2">
                            <svg
                                viewBox="0 0 36 18"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.6"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                                className="h-5 w-8 text-[#60A5FA]"
                            >
                                <path d="M2 13c5 3 10-7 7-9-3-2-4 7 3 8 6 1 13-3 19-8" />
                                <path d="m27 3 5 1-1 5" />
                            </svg>
                            <span>Every Model,</span>
                        </span>
                        <br />
                        <span>One Clear Dashboard </span>
                        <span
                            aria-hidden="true"
                            className="inline-flex h-8 w-8 -translate-y-0.5 items-center justify-center rounded-lg border border-[#2563EB]/35 bg-[#2563EB]/15 text-[#60A5FA]"
                        >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                                <path d="M3 3v18h18" />
                                <path d="m7 14 4-4 3 3 5-5" />
                            </svg>
                        </span>
                    </h2>

                    <p className="mt-3.5 text-xs leading-relaxed text-gray-400 sm:text-sm">
                        Compute, model accuracy and inference latency for every AI pipeline,
                        updated weekly and shared with you. This is what your telemetry looks
                        like with us.
                    </p>
                </div>

                {/* MAIN 2-COLUMN DASHBOARD LAYOUT */}
                <div className="mt-12 grid grid-cols-1 items-start gap-6 lg:grid-cols-[1.45fr_0.85fr]">
                    {/* LEFT COLUMN: FILTER TABS + TABLE + SUMMARY CARD */}
                    <div className="min-w-0">
                        {/* Filter Tabs */}
                        <div className="flex flex-wrap items-center gap-2">
                            {CATEGORIES.map((cat) => {
                                const isActive = activeCategory === cat.id;
                                return (
                                    <button
                                        key={cat.id}
                                        type="button"
                                        onClick={() => {
                                            setActiveCategory(cat.id);
                                            const firstMatch =
                                                cat.id === "all"
                                                    ? PIPELINES[0]
                                                    : PIPELINES.find((p) => p.category === cat.id);
                                            if (firstMatch) setSelectedId(firstMatch.id);
                                        }}
                                        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 ${isActive
                                                ? "bg-[#2563EB] text-white"
                                                : "border border-white/10 bg-[#0B0F17] text-gray-400 hover:border-[#2563EB] hover:text-white"
                                            }`}
                                    >
                                        <span>{cat.label}</span>
                                        <span
                                            className={`text-[10px] ${isActive ? "text-blue-100" : "text-gray-500"
                                                }`}
                                        >
                                            {cat.count}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Table Header & Rows */}
                        <div className="mt-5 overflow-x-auto">
                            <div className="min-w-[580px]">
                                {/* Column Labels */}
                                <div className="grid grid-cols-[1.55fr_0.85fr_0.7fr_0.65fr_0.9fr_0.65fr] items-center gap-3 px-4 pb-2.5 text-[11px] font-medium text-gray-500">
                                    <span>Pipeline</span>
                                    <span>Compute</span>
                                    <span>Accuracy</span>
                                    <span>Latency</span>
                                    <span>12-wk trend</span>
                                    <span className="text-right">Details</span>
                                </div>

                                {/* Rows */}
                                <div className="space-y-2">
                                    {visiblePipelines.map((row) => {
                                        const isSelected = row.id === activePipeline.id;
                                        return (
                                            <div
                                                key={row.id}
                                                onClick={() => setSelectedId(row.id)}
                                                className={`grid cursor-pointer grid-cols-[1.55fr_0.85fr_0.7fr_0.65fr_0.9fr_0.65fr] items-center gap-3 rounded-2xl border px-4 py-2.5 transition-colors duration-200 ${isSelected
                                                        ? "border-[#2563EB] bg-[#0F172A]"
                                                        : "border-white/[0.07] bg-[#0B0F17] hover:border-[#2563EB]"
                                                    }`}
                                            >
                                                {/* Pipeline Name + Icon */}
                                                <div className="flex min-w-0 items-center gap-3">
                                                    <span
                                                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${isSelected
                                                                ? "border-[#2563EB] bg-[#2563EB] text-white"
                                                                : "border-[#2563EB]/25 bg-[#2563EB]/10 text-[#60A5FA]"
                                                            }`}
                                                    >
                                                        {row.icon}
                                                    </span>
                                                    <div className="min-w-0">
                                                        <div className="font-heading truncate text-xs font-semibold text-white">
                                                            {row.name}
                                                        </div>
                                                        <div className="truncate text-[10px] text-gray-400">
                                                            {row.subtitle}
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="text-xs font-medium text-gray-200">
                                                    {row.compute}
                                                </div>

                                                <div className="text-xs font-semibold text-[#60A5FA]">
                                                    {row.accuracy}
                                                </div>

                                                <div className="text-xs text-gray-300">
                                                    {row.latency}
                                                </div>

                                                <div>
                                                    <MiniSparkline values={row.trend} id={row.id} />
                                                </div>

                                                <div className="flex justify-end">
                                                    <button
                                                        type="button"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            setSelectedId(row.id);
                                                        }}
                                                        className={`cursor-pointer rounded-full px-4 py-1.5 text-[11px] font-medium transition-colors ${isSelected
                                                                ? "bg-[#2563EB] text-white"
                                                                : "border border-white/15 bg-white/[0.04] text-gray-300 hover:border-[#2563EB] hover:text-white"
                                                            }`}
                                                    >
                                                        View
                                                    </button>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        {/* Bottom Summary Bar */}
                        <Link
                            href="/work"
                            className="mt-4 flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#0B0F17] p-4 transition-colors duration-200 hover:border-[#2563EB]"
                        >
                            <div className="flex items-center gap-4">
                                <div className="hidden items-center -space-x-2 sm:flex">
                                    {PIPELINES.slice(0, 4).map((p) => (
                                        <span
                                            key={p.id}
                                            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#2563EB]/30 bg-[#0F172A] text-[#60A5FA] ring-2 ring-[#0B0F17]"
                                        >
                                            {p.icon}
                                        </span>
                                    ))}
                                </div>
                                <div>
                                    <div className="font-heading text-xs font-semibold text-white sm:text-sm">
                                        One report for every AI pipeline
                                    </div>
                                    <p className="mt-0.5 text-[11px] text-gray-400">
                                        $18,600 compute → $288,400 automation value across 7
                                        pipelines this month (sample). See how we ship ML.
                                    </p>
                                </div>
                            </div>

                            <span className="shrink-0 text-sm text-[#60A5FA]">→</span>
                        </Link>
                    </div>

                    {/* RIGHT COLUMN: FEATURED DARK CHART CARD + AUDIT CARD */}
                    <div className="space-y-4">
                        {/* Featured Chart Card */}
                        <div className="relative overflow-hidden rounded-[28px] border border-[#2563EB]/35 bg-gradient-to-b from-[#0F172A] via-[#0B0F17] to-[#080B12] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.75)]">
                            {/* Top Row: Selected Model + Metric */}
                            <div className="flex items-start justify-between gap-3">
                                <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.05] py-1.5 pr-3.5 pl-1.5">
                                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2563EB] text-white">
                                        {activePipeline.icon}
                                    </span>
                                    <span className="font-heading text-xs font-semibold text-white">
                                        {activePipeline.name}
                                    </span>
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        className="h-3.5 w-3.5 text-gray-400"
                                    >
                                        <path d="m6 9 6 6 6-6" />
                                    </svg>
                                </div>

                                <div className="text-right">
                                    <div className="font-heading text-xl font-bold text-white">
                                        {activePipeline.accuracy}
                                    </div>
                                    <div className="text-xs font-semibold text-white">
                                        {activePipeline.metricTitle}
                                    </div>
                                    <div className="mt-0.5 text-[10px] font-medium text-[#60A5FA]">
                                        {activePipeline.delta}
                                    </div>
                                </div>
                            </div>

                            {/* Sub-label */}
                            <div className="mt-5 flex items-center gap-2 text-[11px] text-gray-400">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                                <span>
                                    Weekly {activePipeline.metricTitle} · sample pipeline
                                </span>
                            </div>

                            {/* Main SVG Area Chart */}
                            <div className="mt-3">
                                <svg
                                    viewBox="0 0 320 170"
                                    className="h-44 w-full overflow-visible"
                                    aria-label={`${activePipeline.name} performance trend`}
                                >
                                    <defs>
                                        <linearGradient id="featuredChartGrad" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.45" />
                                            <stop offset="100%" stopColor="#2563EB" stopOpacity="0.02" />
                                        </linearGradient>
                                    </defs>

                                    {/* Subtle Horizontal Guide Lines */}
                                    {[40, 85, 130].map((y) => (
                                        <line
                                            key={y}
                                            x1="14"
                                            y1={y}
                                            x2="306"
                                            y2={y}
                                            stroke="rgba(255,255,255,0.06)"
                                            strokeDasharray="3 3"
                                        />
                                    ))}

                                    {/* Area & Curve */}
                                    <path d={chart.area} fill="url(#featuredChartGrad)" />
                                    <path
                                        d={chart.line}
                                        fill="none"
                                        stroke="#F8FAFC"
                                        strokeWidth="2.2"
                                        strokeLinecap="round"
                                    />

                                    {/* Endpoint Glow Dot */}
                                    <circle
                                        cx={chart.last.x}
                                        cy={chart.last.y}
                                        r="7"
                                        fill="#2563EB"
                                        fillOpacity="0.35"
                                    />
                                    <circle
                                        cx={chart.last.x}
                                        cy={chart.last.y}
                                        r="3.8"
                                        fill="#FFFFFF"
                                        stroke="#2563EB"
                                        strokeWidth="2"
                                    />
                                </svg>

                                {/* X-Axis Week Labels */}
                                <div className="mt-1 flex items-center justify-between px-2 text-[10px] text-gray-500">
                                    <span>W1</span>
                                    <span>W4</span>
                                    <span>W7</span>
                                    <span>W10</span>
                                </div>
                            </div>

                            {/* Bottom 3 Stat Boxes */}
                            <div className="mt-4 grid grid-cols-3 gap-2">
                                <div className="rounded-xl border border-white/[0.08] bg-white/[0.04] p-2.5 text-center">
                                    <div className="text-[10px] text-gray-400">Compute</div>
                                    <div className="font-heading mt-0.5 text-xs font-bold text-white">
                                        {activePipeline.compute}
                                    </div>
                                </div>
                                <div className="rounded-xl border border-white/[0.08] bg-white/[0.04] p-2.5 text-center">
                                    <div className="text-[10px] text-gray-400">Est. Value</div>
                                    <div className="font-heading mt-0.5 text-xs font-bold text-[#60A5FA]">
                                        {activePipeline.valueGenerated}
                                    </div>
                                </div>
                                <div className="rounded-xl border border-white/[0.08] bg-white/[0.04] p-2.5 text-center">
                                    <div className="text-[10px] text-gray-400">Latency</div>
                                    <div className="font-heading mt-0.5 text-xs font-bold text-white">
                                        {activePipeline.latency}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Bottom Free AI Audit Card */}
                        <Link
                            href="/audit"
                            className="flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#0B0F17] p-5 transition-colors duration-200 hover:border-[#2563EB]"
                        >
                            <div>
                                <div className="font-heading flex items-center gap-2 text-sm font-bold text-white">
                                    <span>Get a free AI &amp; data audit</span>
                                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-[#2563EB]/15 text-[#60A5FA]">
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3 w-3">
                                            <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
                                        </svg>
                                    </span>
                                </div>
                                <p className="mt-1 text-[11px] leading-relaxed text-gray-400">
                                    We review your Python pipelines, LLMs and SQL data models and show
                                    where accuracy or compute is leaking.
                                </p>
                            </div>

                            <span className="shrink-0 text-sm text-[#60A5FA]">→</span>
                        </Link>
                    </div>
                </div>

                {/* FOOTNOTE */}
                <p className="mt-6 text-center text-[11px] text-gray-500">
                    *Illustrative sample dashboard, not a live client deployment.
                </p>
            </div>
        </section>
    );
}