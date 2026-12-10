"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const FEATURES = [
    {
        number: "01",
        title: "One AI team across three time zones",
        description:
            "Strategists in New York, AI architects in Dubai and ML engineers in Pakistan hand off models across time zones, so training, evaluation and deployments move around the clock.",
        icon: (
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
            >
                <circle cx="12" cy="12" r="9" />
                <path d="M3.6 9h16.8M3.6 15h16.8" />
                <path d="M12 3a14.5 14.5 0 0 1 0 18M12 3a14.5 14.5 0 0 0 0 18" />
            </svg>
        ),
    },
    {
        number: "02",
        title: "AI, Data Science and Automation under one roof",
        description:
            "Machine Learning, Deep Learning, LLMs, NLP, Computer Vision and Data Analytics are engineered together using Python, PyTorch, TensorFlow and LangChain—not by disconnected vendors.",
        icon: (
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
            >
                <polygon points="12 2 2 7 12 12 22 7 12 2" />
                <polyline points="2 12 12 17 22 12" />
                <polyline points="2 17 12 22 22 17" />
            </svg>
        ),
    },
    {
        number: "03",
        title: "Measuring impact, not vanity benchmarks",
        description:
            "Every partner gets live model telemetry and weekly reviews focused on accuracy, latency, inference cost and measurable business ROI.",
        icon: (
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
            >
                <path d="M3 3v18h18" />
                <path d="m7 14 4-4 3 3 6-6" />
                <path d="M16 7h4v4" />
            </svg>
        ),
    },
];

const OFFICES_CONFIG = [
    {
        id: "usa",
        name: "USA",
        tzLabel: "EST (UTC−5)",
        timeZone: "America/New_York",
        fallbackTime: "7:31 AM",
        fallbackOpen: false,
        barLeftPercent: 58.33,
        barWidthPercent: 37.5,
    },
    {
        id: "dubai",
        name: "Dubai",
        tzLabel: "GST (UTC+4)",
        timeZone: "Asia/Dubai",
        fallbackTime: "4:31 PM",
        fallbackOpen: true,
        barLeftPercent: 20.83,
        barWidthPercent: 37.5,
    },
    {
        id: "pakistan",
        name: "Pakistan",
        tzLabel: "PKT (UTC+5)",
        timeZone: "Asia/Karachi",
        fallbackTime: "5:31 PM",
        fallbackOpen: true,
        barLeftPercent: 16.67,
        barWidthPercent: 37.5,
    },
];

const ROOF_PILLARS = [
    {
        title: "AI & Machine Learning",
        subtitle: "ML, Deep Learning, NLP, Computer Vision, PyTorch...",
        href: "/services#ai-ml",
        icon: (
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
            >
                <rect x="4" y="4" width="16" height="16" rx="2" />
                <rect x="9" y="9" width="6" height="6" />
                <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
            </svg>
        ),
    },
    {
        title: "Generative AI & LLMs",
        subtitle: "OpenAI, Hugging Face, LangChain, RAG, AI Agents...",
        href: "/services#generative-ai",
        icon: (
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
            >
                <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
            </svg>
        ),
    },
    {
        title: "Data Science & Analytics",
        subtitle: "Python, TensorFlow, Keras, Pandas, NumPy, SQL...",
        href: "/services#data-science",
        icon: (
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
            >
                <path d="M18 20V10M12 20V4M6 20v-6" />
            </svg>
        ),
    },
];

// Pixel rocket layout for dark background:
// 1 = #F8FAFC (crisp white outline & trail), 2 = #2563EB (brand blue), 3 = #60A5FA (glowing sky blue)
const ROCKET_GRID = [
    [0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 2, 2, 2, 2, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 2, 2, 3, 3, 2, 2, 0, 0, 0, 0],
    [0, 0, 0, 2, 2, 0, 0, 0, 0, 2, 2, 0, 0, 0],
    [0, 0, 0, 2, 1, 0, 0, 0, 0, 1, 2, 0, 0, 0],
    [0, 0, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 0, 0],
    [0, 0, 0, 1, 0, 1, 3, 3, 1, 0, 1, 0, 0, 0],
    [0, 0, 0, 1, 0, 1, 3, 3, 1, 0, 1, 0, 0, 0],
    [0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0, 0, 0],
    [0, 0, 2, 1, 0, 0, 0, 0, 0, 0, 1, 2, 0, 0],
    [0, 2, 2, 1, 0, 0, 0, 0, 0, 0, 1, 2, 2, 0],
    [2, 2, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 2, 2],
    [2, 2, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 2, 2],
    [2, 0, 0, 0, 1, 2, 2, 2, 2, 1, 0, 0, 0, 2],
    [2, 0, 0, 0, 0, 2, 2, 2, 2, 0, 0, 0, 0, 2],
    [0, 0, 0, 0, 0, 3, 2, 2, 3, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 3, 3, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
    [0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0],
    [0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0],
    [0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 0, 0, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0],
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

function getOfficeStatus(date, timeZone) {
    const timeFormatted = new Intl.DateTimeFormat("en-US", {
        timeZone,
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
    }).format(date);

    const hour24 = Number(
        new Intl.DateTimeFormat("en-US", {
            timeZone,
            hour: "numeric",
            hour12: false,
        }).format(date)
    );

    const isOpen = hour24 >= 9 && hour24 < 18;
    return { timeFormatted, isOpen };
}

export default function AboutSection() {
    const [now, setNow] = useState(null);

    useEffect(() => {
        setNow(new Date());
        const interval = setInterval(() => {
            setNow(new Date());
        }, 30000);
        return () => clearInterval(interval);
    }, []);

    const officeStatuses = OFFICES_CONFIG.map((office) => {
        if (!now) {
            return {
                ...office,
                time: office.fallbackTime,
                isOpen: office.fallbackOpen,
            };
        }
        const { timeFormatted, isOpen } = getOfficeStatus(now, office.timeZone);
        return {
            ...office,
            time: timeFormatted,
            isOpen,
        };
    });

    const openCount = officeStatuses.filter((o) => o.isOpen).length;

    const utcMarkerPercent = now
        ? ((now.getUTCHours() + now.getUTCMinutes() / 60) / 24) * 100
        : 52.1;

    return (
        <section className="font-body relative w-full bg-black px-4 py-16 text-white lg:py-24">
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 lg:grid-cols-[0.95fr_1.15fr] lg:gap-10">
                {/* LEFT COLUMN */}
                <div>
                    {/* Eyebrow Pill */}
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                        <span className="text-[11px] font-semibold tracking-[0.16em] text-gray-300 uppercase">
                            Who We Are
                        </span>
                    </div>

                    {/* Main Heading */}
                    <h2 className="font-heading mt-5 text-4xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl">
                        About Tensyra
                        <br />
                        <span className="bg-gradient-to-r from-white via-[#93C5FD] to-[#2563EB] bg-clip-text text-transparent">
                            Global AI
                        </span>{" "}
                        <span
                            aria-hidden="true"
                            className="inline-flex h-9 w-9 translate-y-1 items-center justify-center rounded-xl border border-[#2563EB]/30 bg-[#2563EB]/15 text-[#60A5FA]"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="h-5 w-5"
                            >
                                <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                                <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
                                <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
                                <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
                            </svg>
                        </span>
                    </h2>

                    {/* Intro Copy */}
                    <p className="mt-5 max-w-xl text-sm leading-relaxed text-gray-400 sm:text-[15px]">
                        One AI engineering studio with three home bases:{" "}
                        <span className="font-semibold text-white">
                            New York, Dubai and Pakistan
                        </span>
                        . Data scientists, ML engineers and AI architects work as a single
                        team, so your models, data pipelines and AI automation are built
                        together and measured against real business outcomes.
                    </p>

                    {/* 3 Feature Cards */}
                    <div className="mt-7 space-y-3.5">
                        {FEATURES.map((item) => (
                            <div
                                key={item.number}
                                className="group flex items-start gap-4 rounded-2xl border border-white/[0.08] bg-[#0B0F17] p-5 transition-colors duration-200 hover:border-[#2563EB]"
                            >
                                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#2563EB]/25 bg-[#2563EB]/10 text-[#60A5FA] transition-colors duration-200 group-hover:border-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white">
                                    {item.icon}
                                </span>

                                <div className="min-w-0">
                                    <h3 className="font-heading text-[15px] font-semibold text-white">
                                        <span className="mr-2 font-mono text-xs font-bold text-[#60A5FA]">
                                            {item.number}
                                        </span>
                                        {item.title}
                                    </h3>
                                    <p className="mt-1.5 text-xs leading-relaxed text-gray-400 sm:text-[13px]">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-7 flex flex-wrap items-center gap-3">
                        <Link
                            href="/company/about"
                            className="font-heading inline-flex items-center gap-3 rounded-full bg-[#2563EB] px-6 py-3 text-sm font-medium text-white shadow-[0_6px_24px_rgba(37,99,235,0.35)] transition-colors duration-200 hover:bg-[#1D4ED8]"
                        >
                            <span>Our story</span>
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                                className="h-4 w-4 text-white"
                            >
                                <path d="M5 12h14" />
                                <path d="m13 6 6 6-6 6" />
                            </svg>
                        </Link>

                        <Link
                            href="/company/process"
                            className="font-heading inline-flex items-center rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-medium text-white transition-colors duration-200 hover:border-[#2563EB] hover:text-[#60A5FA]"
                        >
                            How we work
                        </Link>
                    </div>
                </div>

                {/* RIGHT COLUMN */}
                <div className="space-y-5">
                    {/* TOP CARD: FOLLOW-THE-SUN TEAM */}
                    <div className="relative overflow-hidden rounded-[28px] border border-white/[0.09] bg-gradient-to-bl from-[#2563EB]/[0.12] via-[#0B0F17] to-[#0B0F17] p-6">
                        {/* Header */}
                        <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                                <p className="text-[11px] font-semibold tracking-[0.16em] text-gray-400 uppercase">
                                    Follow-The-Sun Team
                                </p>
                                <h3 className="font-heading mt-1 text-xl font-bold text-white">
                                    Your work moves while you sleep.
                                </h3>
                            </div>

                            <div className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/30 bg-[#2563EB]/15 px-3 py-1 text-xs font-medium text-[#93C5FD]">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
                                <span>{openCount} of 3 offices open now</span>
                            </div>
                        </div>

                        {/* 3 Office Clocks */}
                        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                            {officeStatuses.map((office) => (
                                <div
                                    key={office.id}
                                    className={`rounded-2xl border p-4 transition-colors duration-200 ${office.isOpen
                                        ? "border-[#2563EB]/60 bg-[#2563EB]/[0.10]"
                                        : "border-white/[0.08] bg-white/[0.03]"
                                        }`}
                                >
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="font-heading text-xs font-semibold text-gray-300">
                                            {office.name}
                                        </span>
                                        <span
                                            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-wider uppercase ${office.isOpen
                                                ? "border border-[#2563EB]/30 bg-[#2563EB]/20 text-[#93C5FD]"
                                                : "bg-white/[0.06] text-gray-400"
                                                }`}
                                        >
                                            {office.isOpen ? "Open" : "Offline"}
                                        </span>
                                    </div>

                                    <div className="font-heading mt-2 text-2xl font-bold tracking-tight text-white">
                                        {office.time}
                                    </div>
                                    <div className="mt-1 text-[11px] text-gray-400">
                                        {office.tzLabel}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* 24-Hour UTC Timeline */}
                        <div className="relative mt-5 pt-1">
                            {/* Current UTC Vertical Marker */}
                            <div
                                style={{
                                    left: `calc(56px + (100% - 56px) * ${utcMarkerPercent / 100})`,
                                }}
                                className="pointer-events-none absolute top-0 bottom-5 z-10 w-px bg-white/45"
                            >
                                <span className="absolute -top-1 -left-[3px] h-2 w-2 rounded-full bg-white ring-2 ring-[#2563EB]" />
                            </div>

                            <div className="space-y-2.5">
                                {officeStatuses.map((office) => (
                                    <div
                                        key={office.id}
                                        className="grid grid-cols-[56px_1fr] items-center gap-2"
                                    >
                                        <span className="text-[11px] font-medium text-gray-400">
                                            {office.name}
                                        </span>
                                        <div className="relative h-2 w-full overflow-hidden rounded-full bg-white/[0.07]">
                                            <div
                                                style={{
                                                    left: `${office.barLeftPercent}%`,
                                                    width: `${office.barWidthPercent}%`,
                                                }}
                                                className="absolute top-0 bottom-0 rounded-full bg-[#2563EB] shadow-[0_0_12px_rgba(37,99,235,0.55)]"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-2 grid grid-cols-[56px_1fr] items-center gap-2 text-[10px] text-gray-500">
                                <span />
                                <div className="flex items-center justify-between">
                                    <span>00 UTC</span>
                                    <span>06</span>
                                    <span>12</span>
                                    <span>18</span>
                                    <span>24</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* BOTTOM ROW: UNDER ONE ROOF + PIXEL ROCKET CARD */}
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-[1.05fr_0.95fr]">
                        {/* Left Card: Under One Roof */}
                        <div className="flex flex-col justify-between rounded-[28px] border border-white/[0.09] bg-[#0B0F17] p-6">
                            <div>
                                <p className="text-[11px] font-semibold tracking-[0.16em] text-gray-400 uppercase">
                                    Under One Roof
                                </p>

                                <div className="mt-4 space-y-2">
                                    {ROOF_PILLARS.map((pillar) => (
                                        <Link
                                            key={pillar.title}
                                            href={pillar.href}
                                            className="group -mx-2 flex items-center justify-between gap-3 rounded-2xl border border-transparent p-2 transition-colors duration-200 hover:border-[#2563EB]"
                                        >
                                            <div className="flex min-w-0 items-center gap-3">
                                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#2563EB]/30 bg-[#2563EB]/15 text-[#60A5FA] transition-colors duration-200 group-hover:border-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white">
                                                    {pillar.icon}
                                                </span>
                                                <div className="min-w-0">
                                                    <div className="flex items-center gap-1.5">
                                                        <span className="font-heading truncate text-sm font-semibold text-white">
                                                            {pillar.title}
                                                        </span>
                                                        <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#2563EB]/20 text-[#60A5FA]">
                                                            <svg
                                                                viewBox="0 0 24 24"
                                                                fill="currentColor"
                                                                className="h-2.5 w-2.5"
                                                            >
                                                                <circle cx="12" cy="12" r="5" />
                                                            </svg>
                                                        </span>
                                                    </div>
                                                    <p className="truncate text-[11px] text-gray-400">
                                                        {pillar.subtitle}
                                                    </p>
                                                </div>
                                            </div>

                                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-gray-500" />
                                        </Link>
                                    ))}
                                </div>
                            </div>

                            {/* Mini Summary Box + Footer Link */}
                            <div className="mt-6">
                                <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3.5">
                                    <div className="flex items-center -space-x-2">
                                        {ROOF_PILLARS.map((pillar) => (
                                            <span
                                                key={pillar.title}
                                                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#2563EB]/30 bg-[#0F172A] text-[#60A5FA] ring-2 ring-[#0B0F17]"
                                            >
                                                {pillar.icon}
                                            </span>
                                        ))}
                                    </div>
                                    <div className="text-right">
                                        <div className="font-heading text-xs font-semibold text-white">
                                            One team, one stack.
                                        </div>
                                        <div className="text-[11px] text-gray-400">
                                            Models, data &amp; AI ops unified.
                                        </div>
                                    </div>
                                </div>

                                <Link
                                    href="/services"
                                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#60A5FA] transition-colors hover:text-[#93C5FD]"
                                >
                                    <span>Explore all services</span>
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2.2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="h-3.5 w-3.5"
                                    >
                                        <path d="M5 12h14" />
                                        <path d="m13 6 6 6-6 6" />
                                    </svg>
                                </Link>
                            </div>
                        </div>

                        {/* Right Card: Pixel Rocket + CTA */}
                        <div
                            style={{
                                backgroundImage:
                                    "radial-gradient(rgba(96, 165, 250, 0.16) 1px, transparent 1px)",
                                backgroundSize: "14px 14px",
                            }}
                            className="relative flex min-h-[340px] flex-col items-center justify-between overflow-hidden rounded-[28px] border border-white/[0.09] bg-[#0B0F17] p-5"
                        >
                            {/* Soft Blue Ambient Glow */}
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute -top-12 left-1/2 h-52 w-52 -translate-x-1/2 rounded-full bg-[#2563EB]/20 blur-3xl"
                            />

                            {/* Pixel Rocket SVG */}
                            <div className="relative z-10 flex flex-1 items-center justify-center py-2">
                                <svg
                                    viewBox="0 0 140 240"
                                    className="h-56 w-auto drop-shadow-[0_0_24px_rgba(37,99,235,0.28)]"
                                    aria-label="Tensyra AI rocket illustration"
                                >
                                    {ROCKET_GRID.map((row, y) =>
                                        row.map((cell, x) => {
                                            if (!cell) return null;
                                            const fill =
                                                cell === 1
                                                    ? "#F8FAFC"
                                                    : cell === 2
                                                        ? "#2563EB"
                                                        : "#60A5FA";
                                            return (
                                                <rect
                                                    key={`${x}-${y}`}
                                                    x={x * 10}
                                                    y={y * 10}
                                                    width="9.5"
                                                    height="9.5"
                                                    rx="1"
                                                    fill={fill}
                                                />
                                            );
                                        })
                                    )}
                                </svg>
                            </div>

                            {/* Floating Bottom Pill CTA */}
                            <Link
                                href="/audit"
                                className="group relative z-10 flex w-full items-center justify-between rounded-full border border-white/10 bg-[#111827]/90 p-1.5 pl-5 backdrop-blur-md transition-colors duration-200 hover:border-[#2563EB]"
                            >
                                <span className="font-heading text-sm font-semibold text-white">
                                    Get a Free AI Audit
                                </span>
                                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2563EB] text-white transition-colors duration-200 group-hover:bg-[#1D4ED8]">
                                    <ArrowUpRight className="h-4 w-4" />
                                </span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}