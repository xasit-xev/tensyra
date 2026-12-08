import Link from "next/link";

const marketingLinks = [
    { label: "SEO", href: "/services/seo" },
    { label: "Social Media Marketing", href: "/services/social-media-marketing" },
    { label: "Google Ads & PPC", href: "/services/google-ads-ppc" },
    { label: "Social Media Advertising", href: "/services/social-media-advertising" },
    { label: "Performance Marketing", href: "/services/performance-marketing" },
    { label: "Influencer Marketing", href: "/services/influencer-marketing" },
];

const technologyLinks = [
    { label: "Website Development", href: "/services/website-development" },
    { label: "Mobile App Development", href: "/services/mobile-app-development" },
    { label: "E-commerce Development", href: "/services/ecommerce-development" },
    { label: "AI & Automation", href: "/services/ai-automation" },
    { label: "CRM & MarTech", href: "/services/crm-martech" },
    { label: "Branding & UI/UX", href: "/services/branding-ui-ux" },
];

const companyLinks = [
    { label: "About Us", href: "/about" },
    { label: "Our Work", href: "/work" },
    { label: "Industries", href: "/industries" },
    { label: "Pricing", href: "/pricing" },
    { label: "Partner Program", href: "/partner-program" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
];

const legalLinks = [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms-of-service" },
    { label: "Cookie Policy", href: "/cookie-policy" },
    { label: "Refund & Cancellation", href: "/refund-cancellation" },
    { label: "Disclaimer", href: "/disclaimer" },
    { label: "FAQs", href: "/faqs" },
    { label: "Client Support", href: "/support" },
];

export default function Footer() {
    return (
        <footer className="font-body w-full px-4">
            <div className="font-body relative w-full overflow-hidden rounded-t-[28px] bg-gradient-to-b from-[#FF551A] via-[#A82A0B] via-40% to-[#090808] pt-14 pb-8 text-white">

                <div className="mx-auto max-w-7xl px-4 sm:px-6">

                    {/* Top CTA Section */}
                    <div className="relative z-10 grid grid-cols-1 items-center gap-8 pb-8 md:grid-cols-12">

                        {/* Left Headline */}
                        <div className="md:col-span-5">
                            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-black/25 bg-black/5 px-3 py-1 text-[10px] font-semibold tracking-wider text-black uppercase">
                                <span className="h-1.5 w-1.5 rounded-full bg-black" />
                                NOW BOOKING STRATEGY CALLS
                            </div>

                            <h2 className="font-heading text-3xl font-bold leading-[1.04] tracking-tight text-[#0A0D18] sm:text-4xl">
                                Ready to <br />
                                grow in the <br />
                                <span className="text-white">
                                    US, the GCC <br />
                                    or Pakistan?
                                </span>
                            </h2>
                        </div>

                        {/* Center Portrait Image */}
                        <div className="relative flex justify-center md:col-span-3 md:-mb-10">
                            {/* Replace src with your transparent PNG cutout */}
                            <img
                                src="/images/footer-portrait.png"
                                alt="Growth strategist"
                                className="pointer-events-none h-56 w-auto object-contain select-none md:h-64"
                            />
                        </div>

                        {/* Right Description & CTAs */}
                        <div className="flex flex-col items-start gap-4 md:col-span-4">
                            <p className="text-xs leading-relaxed text-black/85 sm:text-[13px]">
                                Start with a free audit of your website, ads and tracking. A
                                strategist from your nearest office will walk you through what to
                                fix first.
                            </p>

                            <div className="flex flex-col gap-2.5">
                                <Link
                                    href="/audit"
                                    className="font-heading inline-flex items-center justify-between gap-4 rounded-full bg-[#0A0D14] py-1.5 pl-4 pr-1.5 text-xs font-semibold text-white shadow-md transition-opacity hover:opacity-90"
                                >
                                    <span>Get a Free Audit</span>
                                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FF5719] text-[#0A0D14]">
                                        <svg
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2.2"
                                            className="h-3 w-3"
                                        >
                                            <path d="M7 17L17 7M17 7H8M17 7V16" />
                                        </svg>
                                    </span>
                                </Link>

                                <Link
                                    href="/strategy-call"
                                    className="font-heading inline-flex items-center justify-center rounded-full border border-black/20 bg-white/15 px-5 py-2.5 text-xs font-semibold text-[#0A0D14] backdrop-blur-sm transition-colors hover:bg-white/25"
                                >
                                    Book a Strategy Call
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Main Dark Glass Card */}
                    <div className="relative z-20 rounded-2xl border border-white/10 bg-[#1B0905]/85 p-6 shadow-2xl backdrop-blur-md sm:p-8">

                        {/* Top Navigation Grid */}
                        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-6">

                            {/* Brand & Contact Column */}
                            <div className="lg:col-span-2">
                                <Link href="/" className="inline-flex flex-col items-start gap-1.5">
                                    <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-orange-500/40 bg-gradient-to-br from-[#FF6E30] to-[#B62B07] text-white">
                                        <span className="font-heading text-sm font-bold">T</span>
                                    </div>
                                    <span className="font-heading text-xs font-bold tracking-[0.2em] text-white">
                                        TENSYRA
                                    </span>
                                </Link>

                                <p className="mt-2 text-[11px] text-white/55">
                                    Technology Meets Creativity
                                </p>

                                <div className="mt-4 flex flex-col gap-1 text-[11px] text-white/80">
                                    <a href="mailto:support@tensyra.com" className="hover:text-white">
                                        support@tensyra.com
                                    </a>
                                    <a href="tel:+15550148290" className="hover:text-white">
                                        +1 (555) 014-8290
                                    </a>
                                    <a href="tel:+923000000198" className="hover:text-white">
                                        +92 300 0000198
                                    </a>
                                </div>

                                <p className="mt-4 text-[10px] text-white/45">Follow us</p>
                                <div className="mt-2 flex max-w-[150px] flex-wrap gap-1.5">
                                    {/* Instagram */}
                                    <a
                                        href="#"
                                        aria-label="Instagram"
                                        className="flex h-7 w-7 items-center justify-center rounded-md border border-white/15 bg-white/5 text-white/75 transition-colors hover:border-white/30 hover:text-white"
                                    >
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-3.5 w-3.5">
                                            <rect x="3" y="3" width="18" height="18" rx="5" />
                                            <circle cx="12" cy="12" r="4" />
                                            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                                        </svg>
                                    </a>
                                    {/* Facebook */}
                                    <a
                                        href="#"
                                        aria-label="Facebook"
                                        className="flex h-7 w-7 items-center justify-center rounded-md border border-white/15 bg-white/5 text-white/75 transition-colors hover:border-white/30 hover:text-white"
                                    >
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-3.5 w-3.5">
                                            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                                        </svg>
                                    </a>
                                    {/* X / Twitter */}
                                    <a
                                        href="#"
                                        aria-label="X"
                                        className="flex h-7 w-7 items-center justify-center rounded-md border border-white/15 bg-white/5 text-white/75 transition-colors hover:border-white/30 hover:text-white"
                                    >
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-3.5 w-3.5">
                                            <path d="M4 4l16 16M20 4L4 20" />
                                        </svg>
                                    </a>
                                    {/* WhatsApp */}
                                    <a
                                        href="#"
                                        aria-label="WhatsApp"
                                        className="flex h-7 w-7 items-center justify-center rounded-md border border-white/15 bg-white/5 text-white/75 transition-colors hover:border-white/30 hover:text-white"
                                    >
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-3.5 w-3.5">
                                            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                                        </svg>
                                    </a>
                                    {/* Email */}
                                    <a
                                        href="mailto:support@tensyra.com"
                                        aria-label="Email"
                                        className="flex h-7 w-7 items-center justify-center rounded-md border border-white/15 bg-white/5 text-white/75 transition-colors hover:border-white/30 hover:text-white"
                                    >
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-3.5 w-3.5">
                                            <rect x="3" y="5" width="18" height="14" rx="2" />
                                            <path d="m3 7 9 6 9-6" />
                                        </svg>
                                    </a>
                                </div>
                            </div>

                            {/* Marketing & Ads */}
                            <div>
                                <h3 className="mb-3 text-[11px] font-medium text-white/45">
                                    Marketing &amp; Ads
                                </h3>
                                <ul className="space-y-2 text-[11px] text-white/85">
                                    {marketingLinks.map((item) => (
                                        <li key={item.label}>
                                            <Link href={item.href} className="transition-colors hover:text-[#FF6E30]">
                                                {item.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Technology */}
                            <div>
                                <h3 className="mb-3 text-[11px] font-medium text-white/45">
                                    Technology
                                </h3>
                                <ul className="space-y-2 text-[11px] text-white/85">
                                    {technologyLinks.map((item) => (
                                        <li key={item.label}>
                                            <Link href={item.href} className="transition-colors hover:text-[#FF6E30]">
                                                {item.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Company */}
                            <div>
                                <h3 className="mb-3 text-[11px] font-medium text-white/45">
                                    Company
                                </h3>
                                <ul className="space-y-2 text-[11px] text-white/85">
                                    {companyLinks.map((item) => (
                                        <li key={item.label}>
                                            <Link href={item.href} className="transition-colors hover:text-[#FF6E30]">
                                                {item.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Legal & Support */}
                            <div>
                                <h3 className="mb-3 text-[11px] font-medium text-white/45">
                                    Legal &amp; Support
                                </h3>
                                <ul className="space-y-2 text-[11px] text-white/85">
                                    {legalLinks.map((item) => (
                                        <li key={item.label}>
                                            <Link href={item.href} className="transition-colors hover:text-[#FF6E30]">
                                                {item.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Office Location Cards */}
                        <div className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-3">

                            {/* New York */}
                            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                                <div className="flex items-center gap-2">
                                    <span className="text-xs" aria-hidden="true">🇺🇸</span>
                                    <h4 className="font-heading text-xs font-semibold text-white">
                                        New York, United States
                                    </h4>
                                </div>
                                <p className="mt-1 text-[10px] text-white/45">
                                    Mon–Fri, 9:00 AM – 6:00 PM EST · EST (UTC−5)
                                </p>
                                <div className="mt-3 space-y-0.5 text-[11px] text-white/80">
                                    <p>+1 (555) 014-8290</p>
                                    <p>support@tensyra.com</p>
                                </div>
                            </div>

                            {/* Dubai */}
                            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                                <div className="flex items-center gap-2">
                                    <span className="text-xs" aria-hidden="true">🇦🇪</span>
                                    <h4 className="font-heading text-xs font-semibold text-white">
                                        Dubai, United Arab Emirates
                                    </h4>
                                </div>
                                <p className="mt-1 text-[10px] text-white/45">
                                    Mon–Fri, 9:00 AM – 6:00 PM GST · GST (UTC+4)
                                </p>
                                <div className="mt-3 space-y-0.5 text-[11px] text-white/80">
                                    <p>+971 50 000 0142</p>
                                    <p>support@tensyra.com</p>
                                </div>
                            </div>

                            {/* Pakistan */}
                            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                                <div className="flex items-center gap-2">
                                    <span className="text-xs" aria-hidden="true">🇵🇰</span>
                                    <h4 className="font-heading text-xs font-semibold text-white">
                                        Pakistan
                                    </h4>
                                </div>
                                <p className="mt-1 text-[10px] text-white/45">
                                    Mon–Sat, 10:00 AM – 7:00 PM PKT · PKT (UTC+5)
                                </p>
                                <div className="mt-3 space-y-0.5 text-[11px] text-white/80">
                                    <p>+92 300 0000198</p>
                                    <p>support@tensyra.com</p>
                                </div>
                            </div>
                        </div>

                        {/* Disclaimers */}
                        <div className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-[10px] leading-relaxed text-white/45">
                            <p>
                                Tensyra is a digital marketing, advertising and
                                technology agency with offices in the USA, Dubai and Pakistan.
                            </p>
                            <p>
                                <strong className="font-semibold text-white/75">
                                    Result disclaimer:
                                </strong>{" "}
                                The case studies, statistics and results shown on this website
                                describe past work for specific clients and are provided for
                                illustration only. Marketing and advertising outcomes depend on
                                many factors outside our control, including budget, competition,
                                seasonality, platform algorithm changes and the quality of the
                                client&apos;s product and website. We do not guarantee specific
                                rankings, traffic, leads, sales or return on ad spend. Third-party
                                platform names and trademarks belong to their respective owners;
                                references to them do not imply endorsement or partnership unless
                                stated. Service availability, pricing and timelines are confirmed in
                                a written proposal or statement of work.{" "}
                                <Link href="/disclaimer" className="text-[#FF6E30] hover:underline">
                                    Read the full disclaimer.
                                </Link>
                            </p>
                            <p>
                                Results vary by industry, budget and market. Figures shown on this
                                site are illustrative examples, not guarantees of future
                                performance.
                            </p>
                            <p>
                                Platform names and logos mentioned on this site (such as Google,
                                Meta, LinkedIn, TikTok, Shopify and HubSpot) are trademarks of
                                their respective owners and are used for identification only.
                            </p>
                        </div>

                        {/* Bottom Copyright Bar */}
                        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-4 text-[10px] text-white/50 sm:flex-row">
                            <p>© 2026 Tensyra. All rights reserved.</p>

                            <div className="flex items-center gap-4">
                                <Link href="/privacy-policy" className="hover:text-white">
                                    Privacy
                                </Link>
                                <Link href="/terms-of-service" className="hover:text-white">
                                    Terms
                                </Link>
                                <Link href="/cookie-policy" className="hover:text-white">
                                    Cookies
                                </Link>
                                <Link href="/login" className="font-semibold text-white hover:text-[#FF6E30]">
                                    Client login
                                </Link>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </footer>
    );
}