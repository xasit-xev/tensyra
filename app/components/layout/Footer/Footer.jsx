"use client";

import Link from "next/link";
import Image from "next/image";
import logo from "@/public/assests/logo/logo.svg";

const FOOTER_COLUMNS = [
    {
        heading: "AI & Machine Learning",
        links: [
            { label: "Machine Learning (ML)", href: "/services/machine-learning" },
            { label: "Deep Learning & Neural Nets", href: "/services/deep-learning" },
            { label: "Natural Language (NLP)", href: "/services/nlp" },
            { label: "Computer Vision", href: "/services/computer-vision" },
            { label: "Predictive Analytics", href: "/services/predictive-analytics" },
            { label: "MLOps & Model Serving", href: "/services/mlops" },
        ],
    },
    {
        heading: "GenAI & Data Science",
        links: [
            { label: "Generative AI Systems", href: "/services/generative-ai" },
            { label: "Large Language Models", href: "/services/llms" },
            { label: "AI Automation & Agents", href: "/services/ai-automation" },
            { label: "Data Science & Python", href: "/services/data-science" },
            { label: "Data Analytics & SQL", href: "/services/data-analytics" },
            { label: "RAG & Vector Search", href: "/services/rag-search" },
        ],
    },
    {
        heading: "Company",
        links: [
            { label: "About Us", href: "/company/about" },
            { label: "Our Work", href: "/work" },
            { label: "Industries", href: "/industries" },
            { label: "Pricing", href: "/pricing" },
            { label: "Partner Program", href: "/company/partners" },
            { label: "Insights", href: "/insights" },
            { label: "Contact", href: "/contact" },
        ],
    },
    {
        heading: "Legal & Support",
        links: [
            { label: "Privacy Policy", href: "/legal/privacy" },
            { label: "Terms of Service", href: "/legal/terms" },
            { label: "Cookie Policy", href: "/legal/cookies" },
            { label: "AI Governance Policy", href: "/legal/ai-governance" },
            { label: "Disclaimer", href: "/legal/disclaimer" },
            { label: "FAQs", href: "/faqs" },
            { label: "Client Support", href: "/support" },
        ],
    },
];

const SOCIAL_LINKS = [
    {
        name: "LinkedIn",
        href: "https://linkedin.com",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
            </svg>
        ),
    },
    {
        name: "GitHub",
        href: "https://github.com",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
            </svg>
        ),
    },
    {
        name: "X",
        href: "https://x.com",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                <path d="M4 4l16 16M20 4 4 20" />
            </svg>
        ),
    },
    {
        name: "Instagram",
        href: "https://instagram.com",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
            </svg>
        ),
    },
    {
        name: "Email",
        href: "mailto:support@tensyra.ai",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
            </svg>
        ),
    },
];

const OFFICE_CARDS = [
    {
        name: "New York, United States",
        hours: "Mon–Fri, 9:00 AM – 6:00 PM EST · EST (UTC−5)",
        phone: "+1 (212) 555-0148",
        email: "support@tensyra.ai",
        flag: (
            <svg viewBox="0 0 24 24" className="h-4 w-5 shrink-0 rounded-[2px]">
                <rect width="24" height="24" fill="#FFFFFF" />
                <rect y="0" width="24" height="2.4" fill="#B22234" />
                <rect y="4.8" width="24" height="2.4" fill="#B22234" />
                <rect y="9.6" width="24" height="2.4" fill="#B22234" />
                <rect y="14.4" width="24" height="2.4" fill="#B22234" />
                <rect y="19.2" width="24" height="2.4" fill="#B22234" />
                <rect width="11" height="12" fill="#3C3B6E" />
                <circle cx="3" cy="3" r="0.8" fill="#FFF" />
                <circle cx="6" cy="3" r="0.8" fill="#FFF" />
                <circle cx="9" cy="3" r="0.8" fill="#FFF" />
                <circle cx="4.5" cy="6" r="0.8" fill="#FFF" />
                <circle cx="7.5" cy="6" r="0.8" fill="#FFF" />
                <circle cx="3" cy="9" r="0.8" fill="#FFF" />
                <circle cx="6" cy="9" r="0.8" fill="#FFF" />
                <circle cx="9" cy="9" r="0.8" fill="#FFF" />
            </svg>
        ),
    },
    {
        name: "Dubai, United Arab Emirates",
        hours: "Mon–Fri, 9:00 AM – 6:00 PM GST · GST (UTC+4)",
        phone: "+971 4 555 0192",
        email: "support@tensyra.ai",
        flag: (
            <svg viewBox="0 0 24 24" className="h-4 w-5 shrink-0 rounded-[2px]">
                <rect x="6" y="0" width="18" height="8" fill="#00732F" />
                <rect x="6" y="8" width="18" height="8" fill="#FFFFFF" />
                <rect x="6" y="16" width="18" height="8" fill="#000000" />
                <rect x="0" y="0" width="7" height="24" fill="#FF0000" />
            </svg>
        ),
    },
    {
        name: "Pakistan",
        hours: "Mon–Sat, 10:00 AM – 7:00 PM PKT · PKT (UTC+5)",
        phone: "+92 21 3580 0190",
        email: "support@tensyra.ai",
        flag: (
            <svg viewBox="0 0 24 24" className="h-4 w-5 shrink-0 rounded-[2px]">
                <rect x="0" y="0" width="6.5" height="24" fill="#FFFFFF" />
                <rect x="6.5" y="0" width="17.5" height="24" fill="#01411C" />
                <circle cx="15" cy="12" r="4.6" fill="#FFFFFF" />
                <circle cx="16.4" cy="11" r="3.8" fill="#01411C" />
                <polygon
                    points="17.8,9.2 18.3,10.6 19.8,10.6 18.6,11.5 19,12.9 17.8,12 16.6,12.9 17,11.5 15.8,10.6 17.3,10.6"
                    fill="#FFFFFF"
                />
            </svg>
        ),
    },
];

export default function Footer() {
    return (
        <footer className="font-body relative w-full bg-black px-4 pt-6 pb-8 text-white">
            <div className="mx-auto max-w-6xl">
                <div className="relative overflow-hidden rounded-[32px] border border-[#2563EB]/25 bg-gradient-to-b from-[#172554]/65 via-[#0B1221] to-[#080B12] p-7 sm:p-10 lg:p-12">
                    {/* Top Ambient Blue Glow */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-28 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-[#2563EB]/25 blur-3xl"
                    />

                    {/* TOP 5-COLUMN GRID */}
                    <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-[1.25fr_repeat(4,1fr)]">
                        {/* Brand & Contact Column */}
                        <div>
                            <Link href="/" className="inline-flex items-center gap-3">
                                <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-black ring-1 ring-white/15">
                                    <Image
                                        src={logo}
                                        alt="Tensyra logo"
                                        sizes="44px"
                                        className="h-8 w-8 object-cover"
                                    />
                                </span>
                                <span className="font-heading text-lg font-bold tracking-widest text-white uppercase">
                                    tensyra
                                </span>
                            </Link>

                            <p className="mt-4 text-xs font-medium text-blue-100/80">
                                Intelligence Meets Engineering
                            </p>

                            <div className="mt-4 space-y-1.5 text-xs text-gray-300">
                                <a
                                    href="mailto:support@tensyra.ai"
                                    className="block transition-colors hover:text-[#60A5FA]"
                                >
                                    support@tensyra.ai
                                </a>
                                <a
                                    href="tel:+12125550148"
                                    className="block transition-colors hover:text-[#60A5FA]"
                                >
                                    +1 (212) 555-0148
                                </a>
                                <a
                                    href="tel:+922135800190"
                                    className="block transition-colors hover:text-[#60A5FA]"
                                >
                                    +92 21 3580 0190
                                </a>
                            </div>

                            <div className="mt-6">
                                <p className="text-[11px] font-medium text-blue-200/70">
                                    Follow us
                                </p>
                                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                                    {SOCIAL_LINKS.map((social) => (
                                        <a
                                            key={social.name}
                                            href={social.href}
                                            target="_blank"
                                            rel="noreferrer"
                                            aria-label={social.name}
                                            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-gray-200 transition-colors duration-200 hover:border-[#2563EB] hover:text-[#60A5FA]"
                                        >
                                            {social.icon}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* 4 Navigation Columns */}
                        {FOOTER_COLUMNS.map((col) => (
                            <div key={col.heading}>
                                <h3 className="font-heading text-xs font-semibold text-blue-200/75">
                                    {col.heading}
                                </h3>
                                <ul className="mt-4 space-y-2.5">
                                    {col.links.map((item) => (
                                        <li key={item.label}>
                                            <Link
                                                href={item.href}
                                                className="text-xs text-gray-200 transition-colors duration-200 hover:text-[#60A5FA]"
                                            >
                                                {item.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    {/* DIVIDER */}
                    <div className="relative z-10 my-8 h-px w-full bg-white/10" />

                    {/* 3 OFFICE CONTACT CARDS */}
                    <div className="relative z-10 grid grid-cols-1 gap-4 md:grid-cols-3">
                        {OFFICE_CARDS.map((office) => (
                            <div
                                key={office.name}
                                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors duration-200 hover:border-[#2563EB]"
                            >
                                <div className="flex items-center gap-2.5">
                                    {office.flag}
                                    <h4 className="font-heading text-sm font-bold text-white">
                                        {office.name}
                                    </h4>
                                </div>

                                <p className="mt-1.5 text-[11px] text-blue-200/65">
                                    {office.hours}
                                </p>

                                <div className="mt-3.5 space-y-1 text-xs text-gray-200">
                                    <a
                                        href={`tel:${office.phone.replace(/[^+\d]/g, "")}`}
                                        className="block transition-colors hover:text-[#60A5FA]"
                                    >
                                        {office.phone}
                                    </a>
                                    <a
                                        href={`mailto:${office.email}`}
                                        className="block transition-colors hover:text-[#60A5FA]"
                                    >
                                        {office.email}
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* DISCLAIMERS */}
                    <div className="relative z-10 mt-8 space-y-3 text-[11px] leading-relaxed text-gray-400">
                        <p className="font-medium text-gray-300">
                            Tensyra Global AI is an Artificial Intelligence, Machine Learning
                            and data engineering studio with offices in the USA, Dubai and
                            Pakistan.
                        </p>

                        <p>
                            <span className="font-semibold text-gray-300">
                                Results disclaimer:
                            </span>{" "}
                            The case studies, accuracy metrics and benchmarks shown on this
                            website describe past deployments for specific partners and are
                            provided for illustration only. AI and Machine Learning outcomes
                            depend on data quality, volume, infrastructure, domain drift and
                            operational adoption. We do not guarantee specific accuracy,
                            latency, cost savings or ROI benchmarks. Third-party framework names
                            and trademarks belong to their respective owners; references to them
                            do not imply endorsement or partnership unless stated. Service
                            availability, scope and timelines are confirmed in a written
                            proposal or statement of work.{" "}
                            <Link
                                href="/legal/disclaimer"
                                className="font-medium text-[#60A5FA] transition-colors hover:text-[#93C5FD]"
                            >
                                Read the full disclaimer.
                            </Link>
                        </p>

                        <p>
                            Results vary by dataset, industry and compute architecture. Figures
                            shown on this site are illustrative examples, not guarantees of
                            future model performance.
                        </p>

                        <p>
                            Technologies and frameworks mentioned on this site (such as Python,
                            TensorFlow, PyTorch, Scikit-learn, Keras, Hugging Face, OpenAI,
                            LangChain, Pandas, NumPy and SQL) are trademarks of their
                            respective owners and are used for identification only.
                        </p>
                    </div>

                    {/* BOTTOM BAR */}
                    <div className="relative z-10 mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-gray-400">
                        <p>&copy; 2026 Tensyra Global AI. All rights reserved.</p>

                        <div className="flex flex-wrap items-center gap-5">
                            <Link
                                href="/legal/privacy"
                                className="transition-colors hover:text-white"
                            >
                                Privacy
                            </Link>
                            <Link
                                href="/legal/terms"
                                className="transition-colors hover:text-white"
                            >
                                Terms
                            </Link>
                            <Link
                                href="/legal/cookies"
                                className="transition-colors hover:text-white"
                            >
                                Cookies
                            </Link>
                            <Link
                                href="/login"
                                className="font-semibold text-white transition-colors hover:text-[#60A5FA]"
                            >
                                Client login
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}