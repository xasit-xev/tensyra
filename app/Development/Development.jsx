"use client";

import Link from "next/link";

const HIGHLIGHTS = [
    "On-device PyTorch & TensorFlow Lite models for iOS and Android",
    "Embedded LLM copilots powered by OpenAI, LangChain & Hugging Face",
    "Real-time Computer Vision, voice NLP and predictive notifications",
    "End-to-end Python APIs, SQL telemetry and continuous MLOps",
];

export default function MobileAppsSection() {
    return (
        <section className="font-body relative w-full bg-black px-4 py-14 text-white lg:py-20">
            <div className="mx-auto max-w-6xl">
                <div className="relative overflow-hidden rounded-[30px] border border-white/[0.09] bg-[#0B0F17] p-7 sm:p-10 lg:p-12">
                    {/* Top-Left & Right-Side Blue Ambient Glows */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#2563EB]/15 blur-3xl"
                    />
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1/2 right-0 h-80 w-80 -translate-y-1/2 rounded-full bg-[#2563EB]/18 blur-3xl"
                    />

                    {/* Subtle Perspective Grid Floor at Bottom */}
                    <div
                        aria-hidden="true"
                        style={{
                            backgroundImage:
                                "linear-gradient(to right, rgba(37, 99, 235, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(37, 99, 235, 0.14) 1px, transparent 1px)",
                            backgroundSize: "34px 22px",
                            maskImage:
                                "linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 100%)",
                            WebkitMaskImage:
                                "linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 100%)",
                        }}
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
                    />

                    <div className="relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
                        {/* LEFT COLUMN */}
                        <div>
                            {/* Eyebrow Pill */}
                            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-1.5">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                                <span className="text-[11px] font-semibold tracking-[0.14em] text-gray-300">
                                    AI Mobile &amp; Edge Apps
                                </span>
                            </div>

                            {/* Heading */}
                            <h2 className="font-heading mt-5 text-3xl leading-[1.08] font-bold tracking-tight text-white sm:text-4xl lg:text-[44px]">
                                AI apps your users
                                <br />
                                <span className="text-[#3B82F6]">keep on their home</span>
                                <br />
                                <span className="text-[#3B82F6]">screen.</span>
                            </h2>

                            {/* Description */}
                            <p className="mt-5 max-w-md text-xs leading-relaxed text-gray-400 sm:text-sm">
                                We design, train and launch AI-powered iOS and Android apps for
                                fintech, healthcare, retail and enterprise teams—with on-device ML,
                                LLM assistants and predictive analytics built in.
                            </p>

                            {/* 4 Checklist Items */}
                            <ul className="mt-6 space-y-3">
                                {HIGHLIGHTS.map((item) => (
                                    <li key={item} className="flex items-center gap-3">
                                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-white">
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
                                        <span className="text-xs font-medium text-gray-200 sm:text-[13px]">
                                            {item}
                                        </span>
                                    </li>
                                ))}
                            </ul>

                            {/* CTA Buttons */}
                            <div className="mt-8 flex flex-wrap items-center gap-3">
                                <Link
                                    href="/contact?focus=ai-apps"
                                    className="font-heading inline-flex items-center rounded-full bg-[#2563EB] px-6 py-3 text-xs font-semibold text-white shadow-[0_6px_20px_rgba(37,99,235,0.38)] transition-colors duration-200 hover:bg-[#1D4ED8] sm:text-sm"
                                >
                                    Discuss Your AI App
                                </Link>

                                <Link
                                    href="/services#generative-ai"
                                    className="font-heading inline-flex items-center rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-xs font-semibold text-white transition-colors duration-200 hover:border-[#2563EB] hover:text-[#60A5FA] sm:text-sm"
                                >
                                    Explore AI Applications
                                </Link>
                            </div>
                        </div>

                        {/* RIGHT COLUMN: 3 FANNED SMARTPHONE MOCKUPS */}
                        <div className="relative flex min-h-[390px] items-center justify-center sm:min-h-[430px]">
                            {/* Dashed Circular Orbit Ring */}
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute h-[320px] w-[320px] rounded-full border border-dashed border-[#2563EB]/30 sm:h-[370px] sm:w-[370px]"
                            />

                            {/* Top-Left Floating Badge */}
                            <div className="absolute top-2 left-0 z-30 flex items-center gap-2.5 rounded-full border border-white/10 bg-[#0F172A]/95 px-3 py-1.5 shadow-xl backdrop-blur-md sm:top-4 sm:left-2">
                                <div className="flex items-center -space-x-1.5">
                                    {[
                                        { t: "Py", cls: "bg-[#2563EB] text-white" },
                                        { t: "PT", cls: "bg-[#1D4ED8] text-blue-100" },
                                        { t: "TF", cls: "bg-[#0F172A] text-[#60A5FA] border border-[#2563EB]/40" },
                                    ].map((b) => (
                                        <span
                                            key={b.t}
                                            className={`flex h-5 w-5 items-center justify-center rounded-full text-[8px] font-bold ring-1 ring-[#0F172A] ${b.cls}`}
                                        >
                                            {b.t}
                                        </span>
                                    ))}
                                </div>
                                <div>
                                    <div className="font-heading text-[10px] font-semibold text-white">
                                        iOS + Android
                                    </div>
                                    <div className="text-[9px] text-gray-400">
                                        On-device AI + Cloud
                                    </div>
                                </div>
                            </div>

                            {/* PHONES WRAPPER */}
                            <div className="relative z-10 flex items-center justify-center">
                                {/* LEFT PHONE (Predictive Finance) */}
                                <div className="hidden w-[160px] -rotate-6 translate-x-6 translate-y-4 rounded-[28px] border-[3px] border-[#1E293B] bg-[#080C14] p-2.5 shadow-2xl sm:block">
                                    <div className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-white/15" />
                                    <div className="text-[8px] text-gray-400">Good morning, Sara</div>
                                    <div className="mt-1.5 rounded-xl border border-[#2563EB]/30 bg-[#0F172A] p-2.5">
                                        <div className="text-[8px] text-gray-400">AI Cashflow Forecast</div>
                                        <div className="font-heading mt-0.5 text-sm font-bold text-white">
                                            $12,480.50
                                        </div>
                                        <div className="mt-1 text-[8px] font-medium text-[#60A5FA]">
                                            +18.4% confidence
                                        </div>
                                    </div>
                                    <div className="mt-2 grid grid-cols-4 gap-1 text-center text-[7px] text-gray-400">
                                        {["Predict", "Scan", "Agent", "SQL"].map((t) => (
                                            <div key={t} className="rounded-lg bg-white/[0.04] py-1.5">
                                                {t}
                                            </div>
                                        ))}
                                    </div>
                                    <div className="mt-2 space-y-1.5 text-[8px]">
                                        <div className="flex justify-between rounded-lg bg-white/[0.03] px-2 py-1.5 text-gray-300">
                                            <span>Anomaly Check</span>
                                            <span className="text-[#60A5FA]">Clean</span>
                                        </div>
                                        <div className="flex justify-between rounded-lg bg-white/[0.03] px-2 py-1.5 text-gray-300">
                                            <span>Auto-Yield ML</span>
                                            <span className="text-white">+$420</span>
                                        </div>
                                    </div>
                                    <div className="mt-3 flex justify-center">
                                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#2563EB] text-[8px] text-white">
                                            AI
                                        </span>
                                    </div>
                                </div>

                                {/* CENTER PHONE (Main AI Copilot Hub) */}
                                <div className="relative z-20 w-[195px] rounded-[32px] border-[3px] border-[#334155] bg-[#090E18] p-3 shadow-[0_24px_60px_rgba(0,0,0,0.85)] sm:w-[205px]">
                                    {/* Notch & Status */}
                                    <div className="flex items-center justify-between px-1 text-[8px] text-gray-400">
                                        <span>9:41</span>
                                        <span className="h-2.5 w-12 rounded-full bg-black ring-1 ring-white/10" />
                                        <span>5G</span>
                                    </div>

                                    <div className="mt-2.5 flex items-center justify-between">
                                        <span className="font-heading text-xs font-bold text-white">
                                            Tensyra AI
                                        </span>
                                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#2563EB]/20 text-[9px] text-[#60A5FA]">
                                            ✦
                                        </span>
                                    </div>

                                    {/* Prompt Bar */}
                                    <div className="mt-2 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[8px] text-gray-400">
                                        Ask LLM or scan with Vision...
                                    </div>

                                    {/* Blue Hero Banner */}
                                    <div className="mt-2.5 rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] p-3 text-white">
                                        <div className="text-[7px] font-semibold tracking-wider text-blue-100 uppercase">
                                            On-Device ML
                                        </div>
                                        <div className="font-heading mt-0.5 text-sm font-bold">
                                            98.4% Accuracy
                                        </div>
                                        <span className="mt-2 inline-flex rounded-full bg-white px-2.5 py-0.5 text-[8px] font-bold text-[#2563EB]">
                                            Run Model
                                        </span>
                                    </div>

                                    {/* 2x2 Feature Cards */}
                                    <div className="mt-2.5 grid grid-cols-2 gap-2">
                                        {[
                                            { title: "Vision OCR", sub: "18ms latency" },
                                            { title: "NLP Copilot", sub: "LangChain" },
                                            { title: "Forecasting", sub: "Scikit-learn" },
                                            { title: "Guardrails", sub: "Private VPC" },
                                        ].map((card) => (
                                            <div
                                                key={card.title}
                                                className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-2"
                                            >
                                                <div className="h-6 rounded-lg bg-[#2563EB]/15" />
                                                <div className="font-heading mt-1.5 text-[9px] font-semibold text-white">
                                                    {card.title}
                                                </div>
                                                <div className="text-[7px] text-gray-400">
                                                    {card.sub}
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Bottom Nav */}
                                    <div className="mt-3 flex items-center justify-around border-t border-white/[0.07] pt-2">
                                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#2563EB] text-[9px] text-white">
                                            ⊞
                                        </span>
                                        <span className="text-[9px] text-gray-500">◎</span>
                                        <span className="text-[9px] text-gray-500">▤</span>
                                        <span className="text-[9px] text-gray-500">◉</span>
                                    </div>
                                </div>

                                {/* RIGHT PHONE (Smart NLP Scheduling) */}
                                <div className="hidden w-[160px] rotate-6 -translate-x-6 translate-y-4 rounded-[28px] border-[3px] border-[#1E293B] bg-[#080C14] p-2.5 shadow-2xl sm:block">
                                    <div className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-white/15" />
                                    <div className="font-heading text-[10px] font-bold text-white">
                                        AI Triage Visit
                                    </div>
                                    <div className="text-[7px] text-gray-400">
                                        NLP Symptom Match · 99%
                                    </div>

                                    {/* Days */}
                                    <div className="mt-2 grid grid-cols-5 gap-1 text-center text-[7px]">
                                        {[
                                            { d: "12", active: false },
                                            { d: "13", active: false },
                                            { d: "14", active: true },
                                            { d: "15", active: false },
                                            { d: "16", active: false },
                                        ].map((day) => (
                                            <span
                                                key={day.d}
                                                className={`rounded-lg py-1 font-semibold ${day.active
                                                        ? "bg-[#2563EB] text-white"
                                                        : "bg-white/[0.04] text-gray-400"
                                                    }`}
                                            >
                                                {day.d}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Time Slots */}
                                    <div className="mt-2 grid grid-cols-2 gap-1 text-center text-[7px]">
                                        {["09:00", "10:00", "11:30", "14:00"].map((slot, i) => (
                                            <span
                                                key={slot}
                                                className={`rounded-lg py-1.5 font-medium ${i === 1
                                                        ? "bg-[#2563EB] text-white"
                                                        : "border border-white/10 text-gray-300"
                                                    }`}
                                            >
                                                {slot}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="mt-2 rounded-lg border border-white/10 bg-white/[0.03] p-1.5 text-[7px] text-gray-300">
                                        Thu 14 · 10:00 AM · Verified
                                    </div>

                                    <div className="mt-2 rounded-full bg-[#2563EB] py-1.5 text-center text-[8px] font-semibold text-white">
                                        Confirm AI Visit
                                    </div>
                                </div>
                            </div>

                            {/* Bottom-Left Floating Badge */}
                            <div className="absolute bottom-2 left-0 z-30 flex items-center gap-2.5 rounded-full border border-white/10 bg-[#0F172A]/95 px-3 py-1.5 shadow-xl backdrop-blur-md sm:bottom-3 sm:left-4">
                                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#2563EB] text-white">
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        className="h-3.5 w-3.5"
                                    >
                                        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                                        <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
                                    </svg>
                                </span>
                                <div>
                                    <div className="font-heading text-[10px] font-semibold text-white">
                                        Live in ~10 weeks
                                    </div>
                                    <div className="text-[9px] text-gray-400">
                                        Design → Train → Launch
                                    </div>
                                </div>
                            </div>

                            {/* Bottom-Right Floating Badge */}
                            <div className="absolute right-0 bottom-2 z-30 flex items-center gap-2 rounded-full border border-white/10 bg-[#0F172A]/95 px-3 py-1.5 shadow-xl backdrop-blur-md sm:right-2 sm:bottom-3">
                                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#2563EB]/20 text-[10px] text-[#60A5FA]">
                                    ★
                                </span>
                                <div>
                                    <div className="font-heading text-[10px] font-semibold text-white">
                                        4.8 store rating
                                    </div>
                                    <div className="text-[9px] text-gray-400">
                                        Sample AI client app
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}