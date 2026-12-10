"use client";

const LEFT_DATASETS = [
    {
        label: "Model Accuracy & F1",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
                <circle cx="12" cy="12" r="9" />
                <circle cx="12" cy="12" r="4" />
                <path d="M12 3v2M12 19v2M3 12h2M19 12h2" />
            </svg>
        ),
    },
    {
        label: "Inference Latency",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
            </svg>
        ),
    },
    {
        label: "Token & GPU Cost",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
                <rect x="4" y="4" width="16" height="16" rx="2" />
                <rect x="9" y="9" width="6" height="6" />
                <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
            </svg>
        ),
    },
    {
        label: "Automation ROI",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
                <path d="M3 17l6-6 4 4 8-8" />
                <path d="M17 7h4v4" />
            </svg>
        ),
    },
    {
        label: "Data Drift & Quality",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
                <ellipse cx="12" cy="5" rx="9" ry="3" />
                <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
                <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
            </svg>
        ),
    },
    {
        label: "Pipeline Throughput",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
                <path d="M18 20V10M12 20V4M6 20v-6" />
            </svg>
        ),
    },
];

const METRIC_RINGS = [
    {
        value: "250+",
        label: "AI Models Shipped",
        progress: 0.72,
    },
    {
        value: "98.4%",
        label: "Avg. Accuracy",
        progress: 0.84,
    },
    {
        value: "3",
        label: "Offices, 1 AI Team",
        progress: 0.65,
    },
];

export default function ResultsSection() {
    const radius = 54;
    const circumference = 2 * Math.PI * radius;

    return (
        <section className="font-body relative w-full bg-black px-4 py-14 text-white lg:py-20">
            <div className="mx-auto max-w-6xl">
                <div className="relative overflow-hidden rounded-[30px] border border-white/[0.09] bg-[#0B0F17] p-7 sm:p-10 lg:p-12">
                    {/* Right-side Dotted Grid + Subtle Blue Ambient Glow */}
                    <div
                        aria-hidden="true"
                        style={{
                            backgroundImage:
                                "radial-gradient(rgba(96, 165, 250, 0.14) 1px, transparent 1px)",
                            backgroundSize: "14px 14px",
                        }}
                        className="pointer-events-none absolute inset-y-0 right-0 w-full opacity-70 lg:w-1/2"
                    />
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-16 -right-16 h-72 w-72 rounded-full bg-[#2563EB]/20 blur-3xl"
                    />

                    <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-8">
                        {/* LEFT COLUMN */}
                        <div>
                            {/* Eyebrow Pill */}
                            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-1.5">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                                <span className="text-[11px] font-semibold tracking-[0.16em] text-gray-300 uppercase">
                                    Results, Not Reports
                                </span>
                            </div>

                            {/* Heading */}
                            <h2 className="font-heading mt-5 text-3xl leading-[1.12] font-bold tracking-tight text-white sm:text-4xl lg:text-[42px]">
                                AI Impact You Can
                                <br />
                                Measure, Not Just
                                <br />
                                <span className="text-[#3B82F6]">Activity</span>
                            </h2>

                            {/* Subtitle */}
                            <p className="mt-4 max-w-lg text-xs leading-relaxed text-gray-400 sm:text-sm">
                                Tensyra tracks model accuracy, inference latency, GPU cost and
                                automation ROI—the production numbers your engineering and finance
                                teams actually audit.
                            </p>

                            {/* 6 Dataset / Metric Pills */}
                            <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                                {LEFT_DATASETS.map((item) => (
                                    <div
                                        key={item.label}
                                        className="flex items-center gap-3 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-2.5 transition-colors duration-200 hover:border-[#2563EB]"
                                    >
                                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#2563EB]/25 bg-[#2563EB]/15 text-[#60A5FA]">
                                            {item.icon}
                                        </span>
                                        <span className="truncate text-xs font-medium text-gray-200">
                                            {item.label}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            {/* Footnote */}
                            <p className="mt-4 text-[11px] text-gray-500">
                                *Illustrative production figures
                            </p>
                        </div>

                        {/* RIGHT COLUMN: 3 OVERLAPPING METRIC RINGS */}
                        <div className="relative flex items-center justify-center py-4 lg:justify-end">
                            <div className="relative flex items-center">
                                {/* Left Bracket Accent */}
                                <span
                                    aria-hidden="true"
                                    className="mr-2 hidden h-20 w-2.5 rounded-l-lg border-y border-l border-[#2563EB]/35 sm:block"
                                />

                                <div className="flex flex-wrap items-center justify-center -space-x-3 sm:flex-nowrap sm:-space-x-4">
                                    {METRIC_RINGS.map((ring, idx) => {
                                        const dashOffset =
                                            circumference * (1 - ring.progress);
                                        return (
                                            <div
                                                key={ring.label}
                                                style={{ zIndex: 10 + idx }}
                                                className="relative flex h-36 w-36 flex-col items-center justify-center rounded-full bg-[#0F1522] shadow-[0_12px_32px_rgba(0,0,0,0.65)] transition-transform duration-300 hover:z-30 hover:scale-[1.03] sm:h-40 sm:w-40"
                                            >
                                                {/* SVG Circular Progress Ring */}
                                                <svg
                                                    viewBox="0 0 120 120"
                                                    aria-hidden="true"
                                                    className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
                                                >
                                                    <circle
                                                        cx="60"
                                                        cy="60"
                                                        r={radius}
                                                        fill="none"
                                                        stroke="rgba(255, 255, 255, 0.08)"
                                                        strokeWidth="3"
                                                    />
                                                    <circle
                                                        cx="60"
                                                        cy="60"
                                                        r={radius}
                                                        fill="none"
                                                        stroke="#2563EB"
                                                        strokeWidth="3.5"
                                                        strokeLinecap="round"
                                                        strokeDasharray={circumference}
                                                        strokeDashoffset={dashOffset}
                                                    />
                                                </svg>

                                                <div className="relative z-10 px-3 text-center">
                                                    <div className="font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl">
                                                        {ring.value}
                                                    </div>
                                                    <div className="mt-1 text-[10px] font-medium text-[#60A5FA] sm:text-[11px]">
                                                        {ring.label}
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>

                                {/* Right Bracket Accent */}
                                <span
                                    aria-hidden="true"
                                    className="ml-2 hidden h-20 w-2.5 rounded-r-lg border-y border-r border-[#2563EB]/35 sm:block"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}