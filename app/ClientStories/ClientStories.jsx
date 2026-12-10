"use client";

const TOP_REVIEWS = [
    {
        initials: "MD",
        role: "Clinical AI Director",
        company: "Healthcare Group · New York, USA",
        quote:
            "Their Computer Vision and NLP pipelines automated intake triage with 98.6% accuracy while staying inside our private VPC.",
        tilt: "-rotate-2",
        avatarBg: "bg-[#0F172A] border border-white/15 text-[#60A5FA]",
    },
    {
        initials: "FC",
        role: "Founder & CEO",
        company: "B2B AI SaaS · Lahore, Pakistan",
        quote:
            "One team handled our RAG copilot, Python APIs and LLM guardrails. Support tickets dropped 64% and every reply cites internal docs.",
        tilt: "rotate-1",
        avatarBg: "bg-[#111827] border border-white/15 text-white",
    },
    {
        initials: "SM",
        role: "Head of Operations",
        company: "Real Estate Developer · Riyadh, KSA",
        quote:
            "Their LangChain AI assistant qualifies inquiries around the clock. Response time went from hours to seconds with verified intent scoring.",
        tilt: "-rotate-1",
        avatarBg: "bg-[#2563EB] text-white",
    },
    {
        initials: "EL",
        role: "VP of Data Science",
        company: "Fintech Platform · Karachi, Pakistan",
        quote:
            "They built our PyTorch fraud model and SQL feature store in weeks. Having ML, Deep Learning and MLOps unified saved us months.",
        tilt: "rotate-2",
        avatarBg: "bg-[#2563EB] text-white",
    },
    {
        initials: "VM",
        role: "Chief Technology Officer",
        company: "Logistics Group · Miami, USA",
        quote:
            "The follow-the-sun setup is real: we brief specs in the evening and wake up to tuned TensorFlow & Scikit-learn models by morning.",
        tilt: "-rotate-2",
        avatarBg: "bg-[#0F172A] border border-white/15 text-[#60A5FA]",
    },
];

const BOTTOM_REVIEWS = [
    {
        initials: "AR",
        role: "Head of Analytics",
        company: "Retail Enterprise · Dubai, UAE",
        quote:
            "Switching to their Pandas, NumPy and Keras demand-forecasting models cut stockouts across 40 stores while lowering GPU spend.",
        tilt: "rotate-2",
        avatarBg: "bg-[#0F172A] border border-white/15 text-[#60A5FA]",
    },
    {
        initials: "ZK",
        role: "VP of Engineering",
        company: "Cloud Commerce · Islamabad, Pakistan",
        quote:
            "Their Hugging Face semantic search and OpenAI agents doubled checkout conversion. Latency stays under 25ms at peak load.",
        tilt: "-rotate-1",
        avatarBg: "bg-[#111827] border border-white/15 text-white",
    },
    {
        initials: "AK",
        role: "Director of Automation",
        company: "Supply Chain · Abu Dhabi, UAE",
        quote:
            "Every weekly review focuses on real accuracy, drift and cost per inference—not vanity benchmarks. Best AI partner we have worked with.",
        tilt: "rotate-1",
        avatarBg: "bg-[#2563EB] text-white",
    },
    {
        initials: "RS",
        role: "Chief Product Officer",
        company: "EdTech Platform · Austin, USA",
        quote:
            "From SQL data warehousing to adaptive Neural Networks, their squad ships reliable production AI faster than any in-house hire.",
        tilt: "-rotate-2",
        avatarBg: "bg-[#2563EB] text-white",
    },
    {
        initials: "HT",
        role: "Head of Digital Ops",
        company: "Enterprise Group · Karachi, Pakistan",
        quote:
            "Automated document OCR and Predictive Analytics saved 1,400 engineering hours a quarter with clean, maintainable Python code.",
        tilt: "rotate-2",
        avatarBg: "bg-[#0F172A] border border-white/15 text-[#60A5FA]",
    },
];

function ReviewCard({ review }) {
    return (
        <article
            className={`w-[270px] shrink-0 rounded-[24px] border border-white/[0.09] bg-[#0B0F17] p-5 shadow-[0_16px_40px_rgba(0,0,0,0.6)] transition-colors duration-200 hover:border-[#2563EB] sm:w-[290px] ${review.tilt}`}
        >
            {/* Stars & Quote Icon */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-0.5 text-xs text-[#2563EB]" aria-label="5 out of 5 stars">
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                </div>
                <span className="font-serif text-lg leading-none text-white/20" aria-hidden="true">
                    &rdquo;
                </span>
            </div>

            {/* Quote */}
            <p className="mt-3 border-b border-white/[0.08] pb-4 text-xs leading-relaxed text-gray-300">
                {review.quote}
            </p>

            {/* Author */}
            <div className="mt-4 flex items-center gap-3">
                <div className="relative shrink-0">
                    <span
                        className={`font-heading flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold ${review.avatarBg}`}
                    >
                        {review.initials}
                    </span>
                    <span
                        aria-hidden="true"
                        className="absolute -right-0.5 -bottom-0.5 flex h-4 w-4 items-center justify-center rounded-full border border-[#0B0F17] bg-[#2563EB] text-[8px] text-white"
                    >
                        ✓
                    </span>
                </div>

                <div className="min-w-0">
                    <div className="font-heading truncate text-xs font-semibold text-white">
                        {review.role}
                    </div>
                    <div className="truncate text-[10px] text-gray-400">
                        {review.company}
                    </div>
                </div>
            </div>
        </article>
    );
}

export default function ClientStoriesSection() {
    return (
        <section className="font-body relative w-full overflow-hidden bg-black py-16 text-white lg:py-24">
            {/* Subtle Background Ambient Circles & Connecting Lines */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/4 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.02] blur-xl"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 right-1/4 h-80 w-80 translate-x-1/4 -translate-y-1/3 rounded-full bg-[#2563EB]/10 blur-3xl"
            />

            {/* Edge Fades for Wide Arc Rows */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 z-20 hidden w-24 bg-gradient-to-r from-black to-transparent lg:block"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 z-20 hidden w-24 bg-gradient-to-l from-black to-transparent lg:block"
            />

            {/* TOP REVIEW ROW */}
            <div className="relative z-10 mx-auto flex max-w-[1440px] items-center justify-center gap-5 overflow-x-auto px-4 pt-4 pb-8 [scrollbar-width:none] lg:overflow-visible [&::-webkit-scrollbar]:hidden">
                {TOP_REVIEWS.map((review) => (
                    <ReviewCard key={review.initials + review.company} review={review} />
                ))}
            </div>

            {/* CENTER HERO BLOCK + FLOATING MINI STAT CARDS */}
            <div className="relative z-10 mx-auto my-6 max-w-5xl px-4">
                <div className="relative flex flex-col items-center justify-center py-6 text-center">
                    {/* Floating Left Card: Client Satisfaction */}
                    <div className="mb-6 w-44 rounded-2xl border border-white/[0.09] bg-[#0B0F17]/95 p-3 text-left shadow-xl lg:absolute lg:top-0 lg:left-4 lg:mb-0">
                        <div className="text-[10px] font-medium text-gray-300">
                            Client satisfaction
                        </div>
                        <div className="mt-2.5 flex items-end justify-between gap-1.5">
                            {[
                                { pct: "68%", h: "h-7", bg: "bg-[#2563EB]/70" },
                                { pct: "78%", h: "h-9", bg: "bg-[#2563EB]/85" },
                                { pct: "70%", h: "h-7", bg: "bg-[#2563EB]/70" },
                                { pct: "92%", h: "h-11", bg: "bg-[#2563EB]" },
                            ].map((bar, i) => (
                                <div
                                    key={i}
                                    className={`flex flex-1 items-center justify-center rounded-md ${bar.h} ${bar.bg} text-[8px] font-bold text-white`}
                                >
                                    {bar.pct}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Top Center Chat Icon */}
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#2563EB]/30 bg-[#0F172A] text-[#60A5FA] shadow-md">
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            className="h-4 w-4"
                        >
                            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                        </svg>
                    </span>

                    {/* Eyebrow */}
                    <p className="mt-4 text-[11px] font-semibold tracking-[0.18em] text-[#60A5FA] uppercase">
                        Client Stories
                    </p>

                    {/* Headline */}
                    <h2 className="font-heading mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                        What Our <span className="text-[#3B82F6]">Clients</span> Say
                    </h2>

                    {/* Subtitle (Pakistan replacing India) */}
                    <p className="mt-3 max-w-md text-xs leading-relaxed text-gray-400 sm:text-sm">
                        Teams in the US, the GCC and Pakistan on building Artificial
                        Intelligence, Machine Learning and data automation with one studio.
                    </p>

                    {/* Center Stats Pill */}
                    <div className="mt-6 inline-grid grid-cols-3 divide-x divide-white/10 rounded-full border border-white/10 bg-[#0B0F17] px-2 py-3 shadow-lg sm:px-4">
                        <div className="px-4 sm:px-7">
                            <div className="font-heading text-lg font-bold text-white sm:text-xl">
                                4.9
                            </div>
                            <div className="text-[10px] text-gray-400">Average rating</div>
                        </div>
                        <div className="px-4 sm:px-7">
                            <div className="font-heading text-lg font-bold text-[#60A5FA] sm:text-xl">
                                92%
                            </div>
                            <div className="text-[10px] text-gray-400">Client retention</div>
                        </div>
                        <div className="px-4 sm:px-7">
                            <div className="font-heading text-lg font-bold text-white sm:text-xl">
                                15+
                            </div>
                            <div className="text-[10px] text-gray-400">Countries served</div>
                        </div>
                    </div>

                    {/* Floating Right Card: Cost Saved / AI ROI */}
                    <div className="mt-6 w-44 rounded-2xl border border-white/[0.09] bg-[#0B0F17]/95 p-3 text-left shadow-xl lg:absolute lg:right-2 lg:bottom-2 lg:mt-0">
                        <div className="flex items-center justify-between">
                            <span className="text-[10px] text-gray-400">AI Value</span>
                            <span className="rounded-full bg-[#2563EB]/20 px-1.5 py-0.5 text-[9px] font-bold text-[#60A5FA]">
                                +48%
                            </span>
                        </div>
                        <div className="font-heading mt-1 text-base font-bold text-white">
                            $53,800
                        </div>
                        <svg viewBox="0 0 120 26" fill="none" className="mt-1.5 h-5 w-full">
                            <path
                                d="M2 22 C 26 20, 42 15, 62 13 C 82 11, 96 6, 118 3"
                                stroke="#2563EB"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                            />
                        </svg>
                    </div>
                </div>
            </div>

            {/* BOTTOM REVIEW ROW */}
            <div className="relative z-10 mx-auto flex max-w-[1440px] items-center justify-center gap-5 overflow-x-auto px-4 pt-6 pb-4 [scrollbar-width:none] lg:overflow-visible [&::-webkit-scrollbar]:hidden">
                {BOTTOM_REVIEWS.map((review) => (
                    <ReviewCard key={review.initials + review.company} review={review} />
                ))}
            </div>

            {/* Footnote */}
            <p className="relative z-10 mt-6 text-center text-[11px] text-gray-500">
                *Illustrative figures and sample reviews
            </p>
        </section>
    );
}