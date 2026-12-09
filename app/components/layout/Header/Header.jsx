"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
// Verify folder spelling ("assests" vs "assets") and that `@/public` resolves in jsconfig/tsconfig
import logo from "@/public/assests/logo/logo.jpg";

const NAV_ITEMS = [
    { label: "Services", href: "/services", dropdownKey: "services" },
    { label: "Work", href: "/work" },
    { label: "Industries", href: "/industries" },
    { label: "Company", href: "/company", dropdownKey: "company" },
    { label: "Insights", href: "/insights" },
];

const SERVICE_CATEGORIES = [
    {
        id: "marketing",
        name: "Marketing",
        countLabel: "6 services",
        tagline:
            "Organic growth that compounds: search, content, social and lifecycle.",
        metricValue: "3×",
        metricLabel: "avg. organic traffic in 12 months*",
        auditLabel: "Get a free SEO audit",
        auditHref: "/audit?focus=seo",
        sidebarIcon: (
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
            >
                <path d="M3 17l6-6 4 4 8-8" />
                <path d="M17 7h4v4" />
            </svg>
        ),
        items: [
            {
                title: "SEO",
                description:
                    "Technical, on-page and local SEO that ranks on Google and AI search",
                href: "/services/seo",
                icon: (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-5 w-5"
                    >
                        <path d="M3 17l6-6 4 4 8-8" />
                        <path d="M17 7h4v4" />
                    </svg>
                ),
            },
            {
                title: "Content Marketing",
                description:
                    "Blogs, landing pages and thought leadership that convert",
                href: "/services/content-marketing",
                icon: (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-5 w-5"
                    >
                        <rect x="5" y="3" width="14" height="18" rx="2" />
                        <path d="M9 7h6M9 11h6M9 15h4" />
                    </svg>
                ),
            },
            {
                title: "Social Media Marketing",
                description:
                    "Always-on content and community for Instagram, LinkedIn and TikTok",
                href: "/services/social-media",
                icon: (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-5 w-5"
                    >
                        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                    </svg>
                ),
            },
            {
                title: "Influencer Marketing",
                description: "Creator campaigns across the US, the GCC and India",
                href: "/services/influencer-marketing",
                icon: (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-5 w-5"
                    >
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                ),
            },
            {
                title: "Email & Automation",
                description:
                    "Lifecycle emails, WhatsApp flows and nurture journeys",
                href: "/services/email-automation",
                icon: (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-5 w-5"
                    >
                        <rect x="3" y="5" width="18" height="14" rx="2" />
                        <path d="m3 7 9 6 9-6" />
                    </svg>
                ),
            },
            {
                title: "Online Reputation",
                description: "Reviews, ratings and brand-search management",
                href: "/services/online-reputation",
                icon: (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-5 w-5"
                    >
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        <path d="m9 12 2 2 4-4" />
                    </svg>
                ),
            },
        ],
    },
    {
        id: "advertising",
        name: "Advertising",
        countLabel: "6 services",
        tagline:
            "Full-funnel paid acquisition engineered for measurable ROAS and pipeline.",
        metricValue: "4.2×",
        metricLabel: "avg. return on ad spend*",
        auditLabel: "Get a free Ads audit",
        auditHref: "/audit?focus=ads",
        sidebarIcon: (
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
            >
                <circle cx="12" cy="12" r="9" />
                <circle cx="12" cy="12" r="5" />
                <circle cx="12" cy="12" r="1.5" fill="currentColor" />
            </svg>
        ),
        items: [
            {
                title: "Google & Search Ads",
                description:
                    "High-intent search, Shopping and Performance Max campaigns",
                href: "/services/google-ads",
                icon: (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-5 w-5"
                    >
                        <circle cx="11" cy="11" r="8" />
                        <path d="m21 21-4.3-4.3" />
                    </svg>
                ),
            },
            {
                title: "Paid Social",
                description:
                    "Meta, LinkedIn and TikTok campaigns built to scale CAC efficiently",
                href: "/services/paid-social",
                icon: (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-5 w-5"
                    >
                        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                    </svg>
                ),
            },
            {
                title: "Programmatic & Display",
                description:
                    "Cross-channel retargeting and account-based display media",
                href: "/services/programmatic",
                icon: (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-5 w-5"
                    >
                        <rect x="3" y="3" width="18" height="14" rx="2" />
                        <path d="M8 21h8M12 17v4" />
                    </svg>
                ),
            },
            {
                title: "YouTube & Video Ads",
                description:
                    "Thumb-stopping creative and full-funnel video sequencing",
                href: "/services/video-ads",
                icon: (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-5 w-5"
                    >
                        <polygon points="6 4 20 12 6 20 6 4" />
                    </svg>
                ),
            },
            {
                title: "Ad Creative Studio",
                description:
                    "Rapid UGC, motion graphics and static ad iteration every week",
                href: "/services/ad-creative",
                icon: (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-5 w-5"
                    >
                        <path d="M12 19l7-7 3 3-7 7-3-3z" />
                        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
                    </svg>
                ),
            },
            {
                title: "Landing Page CRO",
                description:
                    "A/B tested funnels and conversion architecture for paid clicks",
                href: "/services/cro",
                icon: (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-5 w-5"
                    >
                        <path d="M4 14h6v6H4zM14 4h6v6h-6zM14 14l6 6M4 4l6 6" />
                    </svg>
                ),
            },
        ],
    },
    {
        id: "technology",
        name: "Technology",
        countLabel: "6 services",
        tagline:
            "Fast web engineering, clean tracking and AI workflows that power growth.",
        metricValue: "99+",
        metricLabel: "Core Web Vitals performance*",
        auditLabel: "Get a free Tech audit",
        auditHref: "/audit?focus=tech",
        sidebarIcon: (
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
            >
                <rect x="3" y="4" width="18" height="13" rx="2" />
                <path d="M8 21h8M12 17v4" />
            </svg>
        ),
        items: [
            {
                title: "Web & App Engineering",
                description:
                    "High-converting Next.js websites, storefronts and web apps",
                href: "/services/web-engineering",
                icon: (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-5 w-5"
                    >
                        <polyline points="16 18 22 12 16 6" />
                        <polyline points="8 6 2 12 8 18" />
                    </svg>
                ),
            },
            {
                title: "Analytics & Attribution",
                description:
                    "Server-side GTM, GA4, Meta CAPI and revenue attribution",
                href: "/services/analytics",
                icon: (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-5 w-5"
                    >
                        <path d="M18 20V10M12 20V4M6 20v-6" />
                    </svg>
                ),
            },
            {
                title: "CRM & RevOps",
                description:
                    "HubSpot, Salesforce and pipeline automation end-to-end",
                href: "/services/crm-revops",
                icon: (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-5 w-5"
                    >
                        <circle cx="12" cy="12" r="3" />
                        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.84 1 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                    </svg>
                ),
            },
            {
                title: "AI Agents & Workflows",
                description:
                    "Custom AI support, lead qualification and internal ops tools",
                href: "/services/ai-workflows",
                icon: (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-5 w-5"
                    >
                        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                    </svg>
                ),
            },
            {
                title: "E-Commerce Systems",
                description:
                    "Shopify Plus, headless checkout and subscription optimization",
                href: "/services/ecommerce",
                icon: (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-5 w-5"
                    >
                        <circle cx="9" cy="21" r="1" />
                        <circle cx="20" cy="21" r="1" />
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                    </svg>
                ),
            },
            {
                title: "UI/UX & Design Systems",
                description:
                    "Product interfaces, design tokens and conversion-led UX",
                href: "/services/design-systems",
                icon: (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-5 w-5"
                    >
                        <rect x="3" y="3" width="7" height="7" rx="1" />
                        <rect x="14" y="3" width="7" height="7" rx="1" />
                        <rect x="14" y="14" width="7" height="7" rx="1" />
                        <rect x="3" y="14" width="7" height="7" rx="1" />
                    </svg>
                ),
            },
        ],
    },
];

const COMPANY_ITEMS = [
    {
        title: "About Us",
        description: "Our story, values and leadership",
        href: "/company/about",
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
                <circle cx="12" cy="12" r="9" />
                <path d="M12 16v-4" />
                <path d="M12 8h.01" />
            </svg>
        ),
    },
    {
        title: "Our Work",
        description: "Case studies and campaign results",
        href: "/work",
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
                <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
                <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                <path d="M4 22h16" />
                <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
                <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
                <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
            </svg>
        ),
    },
    {
        title: "Industries",
        description: "Real estate, e-commerce, healthcare, ...",
        href: "/industries",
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
                <rect x="4" y="3" width="16" height="18" rx="1.5" />
                <path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1M10 21v-3h4v3" />
            </svg>
        ),
    },
    {
        title: "How We Work",
        description: "Our process from audit to scale",
        href: "/company/process",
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
                <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                <path d="M3 3v5h5" />
                <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
                <path d="M16 16h5v5" />
            </svg>
        ),
    },
    {
        title: "Pricing",
        description: "Retainers, projects and performance ...",
        href: "/pricing",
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
                <line x1="19" y1="5" x2="5" y2="19" />
                <circle cx="6.5" cy="6.5" r="2.5" />
                <circle cx="17.5" cy="17.5" r="2.5" />
            </svg>
        ),
    },
    {
        title: "Insights",
        description: "Guides and news on marketing and te...",
        href: "/insights",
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
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="8" y1="13" x2="16" y2="13" />
                <line x1="8" y1="17" x2="13" y2="17" />
            </svg>
        ),
    },
    {
        title: "Contact Us",
        description: "Talk to a strategist today",
        href: "/contact",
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
                <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
            </svg>
        ),
    },
    {
        title: "Partner Program",
        description: "White-label and referral partnerships",
        href: "/company/partners",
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
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
        ),
    },
    {
        title: "Client Support",
        description: "Help for existing clients",
        href: "/support",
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
                <circle cx="12" cy="12" r="9" />
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                <path d="M12 17h.01" />
            </svg>
        ),
    },
];

const OFFICES = [
    {
        name: "United States",
        details: "New York, United States · EST (UTC−5) · United States, Canada",
        href: "/contact?office=us",
        flag: (
            <svg viewBox="0 0 24 24" className="h-6 w-6 rounded-full">
                <clipPath id="us-clip">
                    <circle cx="12" cy="12" r="12" />
                </clipPath>
                <g clipPath="url(#us-clip)">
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
                </g>
            </svg>
        ),
    },
    {
        name: "Dubai, UAE",
        details: "Dubai, United Arab Emirates · GST (UTC+4) · UAE, Saudi Arabia",
        href: "/contact?office=dubai",
        flag: (
            <svg viewBox="0 0 24 24" className="h-6 w-6 rounded-full">
                <clipPath id="uae-clip">
                    <circle cx="12" cy="12" r="12" />
                </clipPath>
                <g clipPath="url(#uae-clip)">
                    <rect x="6" y="0" width="18" height="8" fill="#00732F" />
                    <rect x="6" y="8" width="18" height="8" fill="#FFFFFF" />
                    <rect x="6" y="16" width="18" height="8" fill="#000000" />
                    <rect x="0" y="0" width="7" height="24" fill="#FF0000" />
                </g>
            </svg>
        ),
    },
    {
        name: "India",
        details: "India · IST (UTC+5:30) · India, South Asia",
        href: "/contact?office=india",
        flag: (
            <svg viewBox="0 0 24 24" className="h-6 w-6 rounded-full">
                <clipPath id="in-clip">
                    <circle cx="12" cy="12" r="12" />
                </clipPath>
                <g clipPath="url(#in-clip)">
                    <rect y="0" width="24" height="8" fill="#FF9933" />
                    <rect y="8" width="24" height="8" fill="#FFFFFF" />
                    <rect y="16" width="24" height="8" fill="#138808" />
                    <circle
                        cx="12"
                        cy="12"
                        r="2.6"
                        fill="none"
                        stroke="#000080"
                        strokeWidth="1"
                    />
                    <circle cx="12" cy="12" r="0.8" fill="#000080" />
                </g>
            </svg>
        ),
    },
];

const PLATFORMS = [
    { name: "Google", bg: "bg-white border border-black/10", text: "G", color: "text-[#4285F4]" },
    { name: "Instagram", bg: "bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF]", text: "IG", color: "text-white text-[10px]" },
    { name: "LinkedIn", bg: "bg-[#0A66C2]", text: "in", color: "text-white text-xs font-bold" },
    { name: "YouTube", bg: "bg-[#FF0000]", text: "▶", color: "text-white text-[10px]" },
    { name: "WhatsApp", bg: "bg-[#25D366]", text: "WA", color: "text-white text-[10px]" },
    { name: "HubSpot", bg: "bg-[#FF7A59]", text: "HS", color: "text-white text-[10px]" },
    { name: "Mailchimp", bg: "bg-[#FFE01B]", text: "MC", color: "text-[#0A0D18] text-[10px]" },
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

function AuditFooterStrip({ onClose }) {
    return (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.06] bg-gradient-to-r from-[#F8FAFF] via-[#EFF6FF]/60 to-[#F8FAFF] px-6 py-3.5 lg:px-8">
            <div className="flex items-center gap-2.5 text-sm text-gray-600">
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 shrink-0 text-[#2563EB]"
                >
                    <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
                </svg>
                <span>
                    Free growth audit: we review your site, ads and tracking and send a
                    90-day plan.
                </span>
            </div>

            <Link
                href="/audit"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563EB] transition-colors hover:text-[#1D4ED8]"
            >
                <span>Get my free audit</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
        </div>
    );
}

export default function Header() {
    const [openDropdown, setOpenDropdown] = useState(null);
    const [activeCategoryId, setActiveCategoryId] = useState("marketing");
    const headerRef = useRef(null);
    const closeTimerRef = useRef(null);

    const activeCategory =
        SERVICE_CATEGORIES.find((c) => c.id === activeCategoryId) ||
        SERVICE_CATEGORIES[0];

    const clearCloseTimer = () => {
        if (closeTimerRef.current) {
            clearTimeout(closeTimerRef.current);
            closeTimerRef.current = null;
        }
    };

    const handleOpen = (key) => {
        clearCloseTimer();
        setOpenDropdown(key);
    };

    const handleDelayedClose = () => {
        clearCloseTimer();
        closeTimerRef.current = setTimeout(() => {
            setOpenDropdown(null);
        }, 140);
    };

    useEffect(() => {
        const onKeyDown = (e) => {
            if (e.key === "Escape") setOpenDropdown(null);
        };
        const onClickOutside = (e) => {
            if (headerRef.current && !headerRef.current.contains(e.target)) {
                setOpenDropdown(null);
            }
        };
        window.addEventListener("keydown", onKeyDown);
        document.addEventListener("mousedown", onClickOutside);
        return () => {
            clearCloseTimer();
            window.removeEventListener("keydown", onKeyDown);
            document.removeEventListener("mousedown", onClickOutside);
        };
    }, []);

    return (
        <header className="font-body relative z-50 w-full px-4 py-4">
            <div
                ref={headerRef}
                onMouseLeave={handleDelayedClose}
                className="relative mx-auto max-w-7xl"
            >
                {/* Top Bar */}
                <div className="flex items-center justify-between rounded-full border border-black/5 bg-gradient-to-r from-white via-[#EFF6FF] to-[#DBEAFE] p-2 pl-4 shadow-md sm:pl-6 md:pl-8">
                    {/* Brand */}
                    <Link
                        href="/"
                        onClick={() => setOpenDropdown(null)}
                        className="flex items-center gap-3"
                    >
                        <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-[5px] bg-[#000]">
                            {/* <Image
                src={logo}
                alt="Tensyra logo"
                fill
                sizes="40px"
                priority
                className="object-cover"
              /> */}
                        </div>
                        <span className="font-heading text-lg font-bold tracking-widest text-[#0A0D18] uppercase">
                            tensyra
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav
                        aria-label="Main navigation"
                        className="hidden items-center gap-1 rounded-full border border-black/[0.06] bg-black/[0.02] p-2 text-sm text-gray-600 md:flex"
                    >
                        {NAV_ITEMS.map(({ label, href, dropdownKey }) => {
                            const isOpen = dropdownKey && openDropdown === dropdownKey;

                            if (dropdownKey) {
                                return (
                                    <button
                                        key={href}
                                        type="button"
                                        aria-expanded={Boolean(isOpen)}
                                        onMouseEnter={() => handleOpen(dropdownKey)}
                                        onClick={() =>
                                            setOpenDropdown(isOpen ? null : dropdownKey)
                                        }
                                        className={`group inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full px-5 py-2.5 leading-none transition-all duration-200 ${isOpen
                                                ? "bg-white font-medium text-[#0A0D18] shadow-[0_2px_10px_rgba(0,0,0,0.08)]"
                                                : "hover:bg-[#FAFAFA] hover:text-[#0A0D18] hover:shadow-[0_2px_8px_rgba(0,0,0,0.06)]"
                                            }`}
                                    >
                                        <span>{label}</span>
                                        <span className="inline-flex h-3 w-3 shrink-0 items-center justify-center">
                                            <svg
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2.2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                aria-hidden="true"
                                                className={`h-3 w-3 transition-transform duration-200 ${isOpen
                                                        ? "rotate-180 text-[#2563EB]"
                                                        : "group-hover:rotate-180 group-hover:text-[#2563EB]"
                                                    }`}
                                            >
                                                <path d="m6 9 6 6 6-6" />
                                            </svg>
                                        </span>
                                    </button>
                                );
                            }

                            return (
                                <Link
                                    key={href}
                                    href={href}
                                    onMouseEnter={() => handleOpen(null)}
                                    onClick={() => setOpenDropdown(null)}
                                    className="rounded-full px-5 py-2.5 leading-none transition-all duration-200 hover:bg-[#FAFAFA] hover:text-[#0A0D18] hover:shadow-[0_2px_8px_rgba(0,0,0,0.06)]"
                                >
                                    {label}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Actions */}
                    <div className="flex items-center gap-2.5">
                        <Link
                            href="/login"
                            aria-label="Login"
                            className="flex h-11 w-11 items-center justify-center rounded-full border border-black/5 bg-white/60 text-gray-700 transition-colors hover:bg-[#FAFAFA]"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.6"
                                aria-hidden="true"
                                className="h-4 w-4"
                            >
                                <rect x="4" y="11" width="16" height="10" rx="2.5" />
                                <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                            </svg>
                        </Link>

                        <Link
                            href="/audit"
                            className="group font-heading relative isolate flex items-center gap-3 overflow-hidden rounded-full bg-[#2563EB] py-1.5 pr-1.5 pl-5 text-sm font-medium text-white shadow-sm transition-all duration-300 hover:bg-[#1D4ED8] hover:shadow-[0_4px_14px_rgba(37,99,235,0.4)]"
                        >
                            <span
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 z-0 -translate-x-[130%] -skew-x-[20deg] bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[130%]"
                            />

                            <span className="relative z-10">Get a Free Audit</span>

                            <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#2563EB]">
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                    aria-hidden="true"
                                    className="relative z-20 h-6 w-6"
                                >
                                    <path
                                        d="M5.41 5.28 Q4.5 4 5.9 4.7 L19 11.25 Q20.5 12 19 12.75 L5.9 19.3 Q4.5 20 5.41 18.72 L9.63 12.8 Q10.2 12 9.63 11.2 Z"
                                        fill="#2563EB"
                                    />
                                </svg>
                            </span>
                        </Link>
                    </div>
                </div>

                {/* SERVICES MEGA-MENU DROPDOWN */}
                {openDropdown === "services" && (
                    <div
                        onMouseEnter={clearCloseTimer}
                        className="absolute top-full right-0 left-0 mt-3 overflow-hidden rounded-[28px] border border-black/[0.07] bg-white/95 shadow-[0_24px_60px_-15px_rgba(10,13,24,0.18)] backdrop-blur-xl"
                    >
                        <div className="grid grid-cols-1 lg:grid-cols-[270px_1fr]">
                            {/* Left Sidebar */}
                            <div className="flex flex-col justify-between border-b border-black/[0.06] bg-gradient-to-b from-white to-[#F8FAFF] p-6 lg:border-r lg:border-b-0">
                                <div>
                                    <p className="mb-4 px-2 text-[11px] font-semibold tracking-[0.18em] text-gray-400 uppercase">
                                        Services
                                    </p>

                                    <div className="space-y-2">
                                        {SERVICE_CATEGORIES.map((cat) => {
                                            const isActive = cat.id === activeCategory.id;
                                            return (
                                                <button
                                                    key={cat.id}
                                                    type="button"
                                                    onMouseEnter={() => setActiveCategoryId(cat.id)}
                                                    onClick={() => setActiveCategoryId(cat.id)}
                                                    className={`flex w-full cursor-pointer items-center justify-between rounded-2xl p-3 text-left transition-all duration-200 ${isActive
                                                            ? "bg-[#0A0D18] text-white shadow-md"
                                                            : "text-[#0A0D18] hover:bg-[#EFF6FF]/80"
                                                        }`}
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <span
                                                            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors ${isActive
                                                                    ? "bg-[#2563EB] text-white"
                                                                    : "border border-[#2563EB]/20 bg-[#EFF6FF] text-[#2563EB]"
                                                                }`}
                                                        >
                                                            {cat.sidebarIcon}
                                                        </span>
                                                        <div>
                                                            <div className="font-heading text-sm font-semibold">
                                                                {cat.name}
                                                            </div>
                                                            <div
                                                                className={`text-xs ${isActive ? "text-gray-400" : "text-gray-500"
                                                                    }`}
                                                            >
                                                                {cat.countLabel}
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {isActive ? (
                                                        <svg
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            strokeWidth="2"
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            className="h-4 w-4 text-[#2563EB]"
                                                        >
                                                            <path d="M5 12h14" />
                                                            <path d="m13 6 6 6-6 6" />
                                                        </svg>
                                                    ) : (
                                                        <ArrowUpRight className="h-3.5 w-3.5 text-gray-400" />
                                                    )}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                <div className="mt-6 pt-4">
                                    <Link
                                        href="/services"
                                        onClick={() => setOpenDropdown(null)}
                                        className="inline-flex items-center gap-1.5 px-2 text-sm font-medium text-[#2563EB] transition-colors hover:text-[#1D4ED8]"
                                    >
                                        <span>All 18 services</span>
                                        <ArrowUpRight className="h-3.5 w-3.5" />
                                    </Link>
                                </div>
                            </div>

                            {/* Right Content */}
                            <div className="p-6 lg:p-8">
                                {/* Category Header */}
                                <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
                                    <div>
                                        <h3 className="font-heading text-2xl font-bold text-[#0A0D18]">
                                            {activeCategory.name}
                                        </h3>
                                        <p className="mt-1 text-sm text-gray-500">
                                            {activeCategory.tagline}
                                        </p>
                                    </div>

                                    <div className="text-left sm:text-right">
                                        <div className="font-heading text-2xl font-bold text-[#2563EB]">
                                            {activeCategory.metricValue}
                                        </div>
                                        <div className="text-xs text-gray-500">
                                            {activeCategory.metricLabel}
                                        </div>
                                    </div>
                                </div>

                                {/* 6 Service Cards */}
                                <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 xl:grid-cols-3">
                                    {activeCategory.items.map((item) => (
                                        <Link
                                            key={item.title}
                                            href={item.href}
                                            onClick={() => setOpenDropdown(null)}
                                            className="group relative flex items-start gap-3.5 rounded-2xl border border-black/[0.07] bg-white p-4 transition-all duration-200 hover:border-[#2563EB]/35 hover:bg-[#F8FAFF] hover:shadow-[0_6px_20px_rgba(37,99,235,0.08)]"
                                        >
                                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#2563EB]/15 bg-[#EFF6FF] text-[#2563EB] transition-colors group-hover:bg-[#2563EB] group-hover:text-white">
                                                {item.icon}
                                            </span>

                                            <div className="min-w-0 flex-1 pr-4">
                                                <div className="font-heading text-[15px] font-semibold text-[#0A0D18]">
                                                    {item.title}
                                                </div>
                                                <p className="mt-1 text-xs leading-relaxed text-gray-500">
                                                    {item.description}
                                                </p>
                                            </div>

                                            <ArrowUpRight className="absolute top-4 right-4 h-3.5 w-3.5 text-gray-400 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2563EB]" />
                                        </Link>
                                    ))}
                                </div>

                                {/* Platforms Bar */}
                                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-black/[0.07] bg-[#FAFAFA] px-5 py-3">
                                    <div className="flex flex-wrap items-center gap-4">
                                        <span className="text-[11px] font-semibold tracking-[0.16em] text-gray-400 uppercase">
                                            Platforms We Run
                                        </span>
                                        <div className="flex items-center -space-x-1.5">
                                            {PLATFORMS.map((p) => (
                                                <span
                                                    key={p.name}
                                                    title={p.name}
                                                    className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold shadow-sm ring-2 ring-white ${p.bg} ${p.color}`}
                                                >
                                                    {p.text}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <Link
                                        href={activeCategory.auditHref}
                                        onClick={() => setOpenDropdown(null)}
                                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0A0D18] transition-colors hover:text-[#2563EB]"
                                    >
                                        <span>{activeCategory.auditLabel}</span>
                                        <ArrowUpRight className="h-3.5 w-3.5" />
                                    </Link>
                                </div>
                            </div>
                        </div>

                        <AuditFooterStrip onClose={() => setOpenDropdown(null)} />
                    </div>
                )}

                {/* COMPANY MEGA-MENU DROPDOWN */}
                {openDropdown === "company" && (
                    <div
                        onMouseEnter={clearCloseTimer}
                        className="absolute top-full right-0 left-0 mt-3 overflow-hidden rounded-[28px] border border-black/[0.07] bg-white/95 shadow-[0_24px_60px_-15px_rgba(10,13,24,0.18)] backdrop-blur-xl"
                    >
                        <div className="grid grid-cols-1 gap-8 p-6 lg:grid-cols-[1.05fr_1fr] lg:p-8">
                            {/* Left: Company Links */}
                            <div>
                                <p className="mb-5 text-[11px] font-semibold tracking-[0.18em] text-gray-400 uppercase">
                                    Company
                                </p>

                                <div className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
                                    {COMPANY_ITEMS.map((item) => (
                                        <Link
                                            key={item.title}
                                            href={item.href}
                                            onClick={() => setOpenDropdown(null)}
                                            className="group -m-2 flex items-start gap-3.5 rounded-2xl p-2 transition-colors hover:bg-[#F8FAFF]"
                                        >
                                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#2563EB]/15 bg-[#EFF6FF] text-[#2563EB] transition-colors group-hover:bg-[#2563EB] group-hover:text-white">
                                                {item.icon}
                                            </span>
                                            <div className="min-w-0">
                                                <div className="font-heading text-[15px] font-semibold text-[#0A0D18] transition-colors group-hover:text-[#2563EB]">
                                                    {item.title}
                                                </div>
                                                <p className="mt-0.5 truncate text-xs text-gray-500">
                                                    {item.description}
                                                </p>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </div>

                            {/* Right: Our Offices */}
                            <div>
                                <p className="mb-5 text-[11px] font-semibold tracking-[0.18em] text-gray-400 uppercase">
                                    Our Offices
                                </p>

                                <div className="space-y-3.5">
                                    {OFFICES.map((office) => (
                                        <Link
                                            key={office.name}
                                            href={office.href}
                                            onClick={() => setOpenDropdown(null)}
                                            className="group flex items-center justify-between gap-4 rounded-2xl border border-black/[0.07] bg-white px-5 py-4 transition-all duration-200 hover:border-[#2563EB]/35 hover:bg-[#F8FAFF] hover:shadow-[0_6px_20px_rgba(37,99,235,0.08)]"
                                        >
                                            <div className="flex min-w-0 items-center gap-4">
                                                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-black/[0.06] bg-[#F8FAFF]">
                                                    {office.flag}
                                                </span>
                                                <div className="min-w-0">
                                                    <div className="font-heading text-[15px] font-semibold text-[#0A0D18]">
                                                        {office.name}
                                                    </div>
                                                    <p className="mt-0.5 truncate text-xs text-gray-500">
                                                        {office.details}
                                                    </p>
                                                </div>
                                            </div>

                                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-gray-400 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2563EB]" />
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <AuditFooterStrip onClose={() => setOpenDropdown(null)} />
                    </div>
                )}
            </div>
        </header>
    );
}