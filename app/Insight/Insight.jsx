"use client";

import Link from "next/link";

const SECONDARY_ARTICLES = [
    {
        id: "pytorch-vs-tensorflow",
        category: "DEEP LEARNING",
        title: "PyTorch vs TensorFlow & Keras: choosing your stack in 2026",
        excerpt:
            "PyTorch leads in custom Neural Networks and LLM research, while TensorFlow and Keras excel in edge inference...",
        date: "Oct 14, 2026",
        readTime: "4 min read",
        href: "/insights/pytorch-vs-tensorflow",
        visual: (
            <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0F172A] to-[#172554]/60 p-3">
                <svg viewBox="0 0 80 80" className="h-20 w-20">
                    <circle
                        cx="40"
                        cy="40"
                        r="28"
                        fill="none"
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth="8"
                    />
                    <circle
                        cx="40"
                        cy="40"
                        r="28"
                        fill="none"
                        stroke="#2563EB"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray="176"
                        strokeDashoffset="44"
                        transform="rotate(-90 40 40)"
                    />
                    <circle
                        cx="40"
                        cy="40"
                        r="28"
                        fill="none"
                        stroke="#60A5FA"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray="176"
                        strokeDashoffset="138"
                        transform="rotate(90 40 40)"
                    />
                </svg>
                <span className="font-heading absolute text-[11px] font-bold text-white">
                    98.4%
                </span>
            </div>
        ),
    },
    {
        id: "ai-engineering-cost",
        category: "AI INFRASTRUCTURE",
        title: "How much does custom AI & LLM engineering cost in 2026? USA vs UAE vs Pakistan",
        excerpt:
            "AI budgets range from focused Scikit-learn and Pandas models to private VPC LLM clusters. Here is what...",
        date: "Sep 30, 2026",
        readTime: "4 min read",
        href: "/insights/ai-engineering-cost-2026",
        visual: (
            <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0F172A] to-[#1E3A8A]/40 p-2.5">
                <div className="w-16 rounded-xl border-2 border-white/20 bg-[#080C14] p-1.5 shadow-lg">
                    <div className="mx-auto mb-1 h-1 w-6 rounded-full bg-white/20" />
                    <div className="rounded-md bg-[#2563EB] p-1.5 text-[7px] font-bold text-white">
                        AI Scope
                    </div>
                    <div className="mt-1 space-y-1">
                        <div className="h-1 w-full rounded-full bg-white/15" />
                        <div className="h-1 w-3/4 rounded-full bg-white/10" />
                    </div>
                    <div className="mt-1.5 rounded-full bg-[#2563EB]/25 py-0.5 text-center text-[6px] font-semibold text-[#93C5FD]">
                        Estimate
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: "enterprise-ai-dubai",
        category: "MARKETS",
        title: "Enterprise AI in Dubai: what works across the UAE and GCC",
        excerpt:
            "The GCC is accelerating sovereign LLMs, Computer Vision and SQL data analytics across healthcare and finance...",
        date: "Sep 9, 2026",
        readTime: "4 min read",
        href: "/insights/enterprise-ai-dubai-gcc",
        visual: (
            <div className="relative flex h-full w-full items-end justify-center overflow-hidden bg-gradient-to-b from-[#1E3A8A]/60 via-[#0F172A] to-[#050811]">
                {/* Ambient Moon/Glow */}
                <span className="absolute top-3 right-4 h-6 w-6 rounded-full bg-[#60A5FA]/25 blur-sm" />
                {/* Stylized Dubai Skyline Silhouette */}
                <svg viewBox="0 0 120 90" className="h-full w-full" preserveAspectRatio="xMidYMax slice">
                    <rect x="10" y="48" width="14" height="42" fill="#0B0F17" />
                    <rect x="27" y="34" width="12" height="56" fill="#111827" />
                    <polygon points="56,6 60,6 64,90 52,90" fill="#0A0D18" />
                    <rect x="57.5" y="2" width="1" height="6" fill="#60A5FA" />
                    <rect x="68" y="42" width="14" height="48" fill="#0F172A" />
                    <rect x="85" y="28" width="12" height="62" fill="#0B0F17" />
                    <rect x="100" y="52" width="12" height="38" fill="#111827" />
                </svg>
            </div>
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

export default function InsightsSection() {
    return (
        <section className="font-body relative w-full bg-black px-4 py-16 text-white lg:py-24">
            <div className="mx-auto max-w-6xl">
                {/* HEADER ROW */}
                <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                    <div>
                        <div className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/30 bg-[#2563EB]/10 px-3.5 py-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                            <span className="text-[11px] font-semibold tracking-[0.16em] text-[#93C5FD] uppercase">
                                Insights
                            </span>
                        </div>

                        <h2 className="font-heading mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[42px]">
                            Ideas for your{" "}
                            <span className="text-[#3B82F6]">next quarter</span>
                        </h2>

                        <p className="mt-2.5 max-w-md text-xs leading-relaxed text-gray-400 sm:text-sm">
                            Practical guides on AI, Machine Learning, LLMs and data pipelines
                            from our teams in the USA, Dubai and Pakistan.
                        </p>
                    </div>

                    <Link
                        href="/insights"
                        className="font-heading inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-[#0B0F17] px-5 py-2.5 text-xs font-semibold text-white transition-colors duration-200 hover:border-[#2563EB] hover:text-[#60A5FA]"
                    >
                        <span>View all insights</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                </div>

                {/* MAIN 2-COLUMN GRID */}
                <div className="mt-9 grid grid-cols-1 gap-5 lg:grid-cols-[1.06fr_0.94fr]">
                    {/* LEFT: FEATURED LATEST ARTICLE */}
                    <article className="relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-white/[0.09] bg-[#0B0F17] p-5 transition-colors duration-200 hover:border-[#2563EB]">
                        {/* Subtle Concentric Blue Decorative Arcs (Bottom-Right) */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -right-16 -bottom-16 h-52 w-52 rounded-full border border-[#2563EB]/15"
                        />
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -right-8 -bottom-8 h-36 w-36 rounded-full border border-[#2563EB]/20"
                        />

                        <div>
                            {/* Featured Graphic Box */}
                            <div className="relative overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#0F172A] via-[#0B1221] to-[#1E3A8A]/45 p-6 sm:p-8">
                                {/* Top-Left LATEST Pill */}
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0B0F17]/90 px-3 py-1 text-[10px] font-semibold tracking-wider text-white uppercase">
                                    <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                                    <span>Latest</span>
                                </span>

                                {/* Center RAG / Search Mockup */}
                                <div className="relative mx-auto mt-5 max-w-[330px] rounded-2xl border border-white/10 bg-[#080C14]/95 p-4 shadow-2xl">
                                    <div className="flex items-center justify-between rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] text-gray-300">
                                        <span className="flex items-center gap-2 truncate">
                                            <span className="font-bold text-[#60A5FA]">AI</span>
                                            <span className="truncate">
                                                enterprise RAG with LangChain
                                            </span>
                                        </span>
                                        <span className="text-gray-400">⌕</span>
                                    </div>

                                    <div className="mt-3 rounded-xl border border-[#2563EB]/45 bg-[#2563EB]/10 p-3">
                                        <div className="flex items-center justify-between text-[9px]">
                                            <span className="font-medium text-gray-300">
                                                tensyra.ai/rag-eval
                                            </span>
                                            <span className="rounded-full bg-[#2563EB]/25 px-1.5 py-0.5 font-semibold text-[#93C5FD]">
                                                ▲ 99.4%
                                            </span>
                                        </div>
                                        <div className="font-heading mt-1 text-xs font-semibold text-[#60A5FA]">
                                            Enterprise RAG · Grounded LLMs
                                        </div>
                                        <div className="mt-1 text-[9px] text-gray-400">
                                            OpenAI · Hugging Face · Vector SQL
                                        </div>
                                    </div>

                                    <div className="mt-2.5 space-y-1.5">
                                        <div className="h-1.5 w-3/4 rounded-full bg-white/10" />
                                        <div className="h-1.5 w-1/2 rounded-full bg-white/[0.06]" />
                                    </div>

                                    {/* Bottom-Left Floating Accuracy Chip */}
                                    <div className="mt-3 flex items-center justify-between gap-2 sm:mt-0">
                                        <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#111827] px-2.5 py-1.5 shadow-lg sm:absolute sm:-bottom-4 sm:-left-4">
                                            <div>
                                                <div className="text-[8px] text-gray-400">
                                                    Retrieval lift
                                                </div>
                                                <div className="font-heading text-xs font-bold text-[#60A5FA]">
                                                    +186%
                                                </div>
                                            </div>
                                            <svg viewBox="0 0 28 14" fill="none" className="h-3.5 w-7">
                                                <path
                                                    d="M2 11 L9 8 L15 9 L26 2"
                                                    stroke="#2563EB"
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                />
                                            </svg>
                                        </div>

                                        {/* Bottom-Right Floating LLM Citation Card */}
                                        <div className="rounded-xl border border-white/10 bg-[#111827] px-2.5 py-2 shadow-lg sm:absolute sm:-right-4 sm:-bottom-5 sm:w-36">
                                            <div className="flex items-center gap-1.5">
                                                <span className="flex h-4 w-4 items-center justify-center rounded bg-[#2563EB] text-[8px] text-white">
                                                    ✦
                                                </span>
                                                <span className="font-heading text-[9px] font-semibold text-white">
                                                    AI Overview
                                                </span>
                                            </div>
                                            <div className="mt-1.5 h-1 w-4/5 rounded-full bg-white/15" />
                                            <div className="mt-1 h-1 w-3/5 rounded-full bg-white/10" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Article Metadata */}
                            <div className="mt-5 flex flex-wrap items-center gap-2.5 text-[11px] text-gray-400">
                                <span className="rounded-full border border-[#2563EB]/30 bg-[#2563EB]/15 px-2.5 py-0.5 text-[10px] font-semibold text-[#93C5FD]">
                                    LLMs &amp; RAG
                                </span>
                                <span>Oct 28, 2026</span>
                                <span>·</span>
                                <span className="inline-flex items-center gap-1">
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                        className="h-3 w-3"
                                    >
                                        <circle cx="12" cy="12" r="9" />
                                        <path d="M12 7v5l3 2" />
                                    </svg>
                                    5 min read
                                </span>
                            </div>

                            {/* Featured Title & Excerpt */}
                            <h3 className="font-heading mt-3 text-xl leading-snug font-bold text-white sm:text-2xl">
                                RAG &amp; LLMs in 2026: scaling OpenAI, Hugging Face and
                                LangChain in production
                            </h3>

                            <p className="mt-2.5 text-xs leading-relaxed text-gray-400 sm:text-sm">
                                Enterprise AI now happens in two layers: grounded SQL &amp; vector
                                retrieval and autonomous agent execution. Here is how to eliminate
                                hallucinations, cut token spend and ship reliable models.
                            </p>
                        </div>

                        {/* Author & Read CTA */}
                        <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-4 pt-2">
                            <div className="flex items-center gap-3">
                                <span className="font-heading flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#0F172A] text-xs font-bold text-[#60A5FA]">
                                    T
                                </span>
                                <div>
                                    <div className="font-heading text-xs font-semibold text-white">
                                        Head of AI Research
                                    </div>
                                    <div className="text-[11px] text-gray-400">
                                        Tensyra Global AI
                                    </div>
                                </div>
                            </div>

                            <Link
                                href="/insights/rag-llms-production-2026"
                                className="font-heading inline-flex items-center gap-3 rounded-full bg-[#2563EB] py-1.5 pr-1.5 pl-4 text-xs font-semibold text-white shadow-[0_6px_20px_rgba(37,99,235,0.35)] transition-colors duration-200 hover:bg-[#1D4ED8]"
                            >
                                <span>Read article</span>
                                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#2563EB]">
                                    <ArrowUpRight className="h-3.5 w-3.5" />
                                </span>
                            </Link>
                        </div>
                    </article>

                    {/* RIGHT: 3 STACKED ARTICLE CARDS */}
                    <div className="flex flex-col justify-between gap-4">
                        {SECONDARY_ARTICLES.map((article) => (
                            <Link
                                key={article.id}
                                href={article.href}
                                className="group flex flex-col gap-4 rounded-[24px] border border-white/[0.09] bg-[#0B0F17] p-3.5 transition-colors duration-200 hover:border-[#2563EB] sm:flex-row sm:items-center"
                            >
                                {/* Left Visual Thumbnail */}
                                <div className="h-36 w-full shrink-0 overflow-hidden rounded-2xl border border-white/[0.07] sm:h-32 sm:w-32">
                                    {article.visual}
                                </div>

                                {/* Right Copy */}
                                <div className="min-w-0 flex-1 pr-2">
                                    <div className="text-[10px] font-semibold tracking-[0.14em] text-[#60A5FA] uppercase">
                                        {article.category}
                                    </div>

                                    <h3 className="font-heading mt-1.5 line-clamp-2 text-sm leading-snug font-bold text-white">
                                        {article.title}
                                    </h3>

                                    <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-gray-400">
                                        {article.excerpt}
                                    </p>

                                    <div className="mt-2.5 flex items-center gap-2 text-[10px] text-gray-500">
                                        <span>{article.date}</span>
                                        <span>·</span>
                                        <span className="inline-flex items-center gap-1">
                                            <svg
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="1.8"
                                                className="h-3 w-3"
                                            >
                                                <circle cx="12" cy="12" r="9" />
                                                <path d="M12 7v5l3 2" />
                                            </svg>
                                            {article.readTime}
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}