"use client";

import React from "react";
import Link from "next/link";

const TECH_ITEMS = [
    {
        name: "OpenAI",
        subtitle: "LLMs & AI Agents",
        tag: "GenAI",
        variant: "dark",
        href: "/services/llms",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
            </svg>
        ),
    },
    {
        name: "Python",
        subtitle: "Core AI & ML runtime",
        tag: "Runtime",
        variant: "glass",
        href: "/services/machine-learning",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
            </svg>
        ),
    },
    {
        name: "PyTorch",
        subtitle: "Deep Learning & tensors",
        tag: "Neural Nets",
        variant: "blue",
        href: "/services/deep-learning",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                <circle cx="5" cy="12" r="2" />
                <circle cx="12" cy="6" r="2" />
                <circle cx="12" cy="18" r="2" />
                <circle cx="19" cy="12" r="2" />
                <path d="M7 11l3-4M7 13l3 4M14 7l3 4M14 17l3-4" />
            </svg>
        ),
    },
    {
        name: "TensorFlow",
        subtitle: "Production ML pipelines",
        tag: "ML",
        variant: "dark",
        href: "/services/machine-learning",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                <rect x="4" y="4" width="16" height="16" rx="2" />
                <rect x="9" y="9" width="6" height="6" />
            </svg>
        ),
    },
    {
        name: "Hugging Face",
        subtitle: "Transformers & NLP",
        tag: "NLP",
        variant: "glass",
        href: "/services/nlp",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
        ),
    },
    {
        name: "LangChain",
        subtitle: "RAG & AI Automation",
        tag: "Agents",
        variant: "blue",
        href: "/services/ai-automation",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
            </svg>
        ),
    },
    {
        name: "Scikit-learn",
        subtitle: "Predictive Analytics",
        tag: "Forecasting",
        variant: "dark",
        href: "/services/predictive-analytics",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                <path d="M3 17l6-6 4 4 8-8" />
                <path d="M17 7h4v4" />
            </svg>
        ),
    },
    {
        name: "Keras",
        subtitle: "Rapid neural models",
        tag: "Deep Learning",
        variant: "glass",
        href: "/services/deep-learning",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                <polygon points="12 2 2 7 12 12 22 7 12 2" />
                <polyline points="2 12 12 17 22 12" />
                <polyline points="2 17 12 22 22 17" />
            </svg>
        ),
    },
    {
        name: "Pandas & NumPy",
        subtitle: "Data Science workflows",
        tag: "Data",
        variant: "blue",
        href: "/services/data-science",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                <path d="M9 3h6M10 3v5l-4.5 7.5A2 2 0 0 0 7.2 18.5h9.6a2 2 0 0 0 1.7-3L14 8V3" />
            </svg>
        ),
    },
    {
        name: "SQL",
        subtitle: "Data Analytics & BI",
        tag: "Analytics",
        variant: "dark",
        href: "/services/data-analytics",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                <ellipse cx="12" cy="5" rx="9" ry="3" />
                <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
                <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
            </svg>
        ),
    },
    {
        name: "Computer Vision",
        subtitle: "Detection, OCR & video",
        tag: "Vision",
        variant: "glass",
        href: "/services/computer-vision",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z" />
                <circle cx="12" cy="12" r="3" />
            </svg>
        ),
    },
    {
        name: "AI Automation",
        subtitle: "Autonomous workflows",
        tag: "AI Ops",
        variant: "blue",
        href: "/services/ai-automation",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
            </svg>
        ),
    },
];

function MarqueePill({ item }) {
    const isBlue = item.variant === "blue";
    const isGlass = item.variant === "glass";

    const cardStyles = isBlue
        ? "border-[#3B82F6] bg-[#2563EB] text-white shadow-[0_6px_20px_rgba(37,99,235,0.28)]"
        : isGlass
            ? "border-white/[0.12] bg-white/[0.06] text-white hover:border-[#2563EB]"
            : "border-white/[0.09] bg-[#0B0F17] text-white hover:border-[#2563EB]";

    const iconStyles = isBlue
        ? "bg-white text-[#2563EB]"
        : "border border-[#2563EB]/30 bg-[#2563EB]/15 text-[#60A5FA]";

    const subtitleStyles = isBlue ? "text-blue-100" : "text-gray-400";

    const tagStyles = isBlue
        ? "bg-[#0A0D18]/85 text-white"
        : isGlass
            ? "border border-white/10 bg-white/[0.08] text-gray-200"
            : "bg-[#2563EB] text-white";

    return (
        <Link
            href={item.href}
            className={`flex shrink-0 items-center gap-3 rounded-full border py-2 pr-3 pl-2.5 transition-colors duration-200 ${cardStyles}`}
        >
            <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${iconStyles}`}
            >
                {item.icon}
            </span>

            <div className="min-w-0 pr-1">
                <div className="font-heading text-xs font-semibold whitespace-nowrap">
                    {item.name}
                </div>
                <div className={`text-[11px] whitespace-nowrap ${subtitleStyles}`}>
                    {item.subtitle}
                </div>
            </div>

            <span
                className={`rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-wide whitespace-nowrap ${tagStyles}`}
            >
                {item.tag}
            </span>
        </Link>
    );
}

export default function AnimatedBar() {
    return (
        <section
            aria-label="AI and Machine Learning technology stack"
            className="font-body relative w-full overflow-hidden border-y border-white/[0.08] bg-black py-5"
        >
            {/* Left & Right Edge Fades */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-black to-transparent sm:w-28"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-black to-transparent sm:w-28"
            />

            {/* Right-to-Left Marquee Track */}
            <div className="marquee-track flex w-max">
                <div className="flex shrink-0 items-center gap-3.5 pr-3.5">
                    {TECH_ITEMS.map((item) => (
                        <MarqueePill key={`a-${item.name}`} item={item} />
                    ))}
                </div>

                <div
                    aria-hidden="true"
                    className="flex shrink-0 items-center gap-3.5 pr-3.5"
                >
                    {TECH_ITEMS.map((item) => (
                        <MarqueePill key={`b-${item.name}`} item={item} />
                    ))}
                </div>
            </div>

            <style jsx>{`
                @keyframes marquee-rtl {
                    0% {
                        transform: translate3d(0, 0, 0);
                    }
                    100% {
                        transform: translate3d(-50%, 0, 0);
                    }
                }

                .marquee-track {
                    animation: marquee-rtl 36s linear infinite;
                    will-change: transform;
                }

                .marquee-track:hover {
                    animation-play-state: paused;
                }

                @media (prefers-reduced-motion: reduce) {
                    .marquee-track {
                        animation: none;
                    }
                }
            `}</style>
        </section>
    );
}