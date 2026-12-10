"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
// Verify folder spelling ("assests" vs "assets") and that `@/public` resolves in jsconfig/tsconfig
import logo from "@/public/assests/logo/logo.svg";

const NAV_ITEMS = [
    { label: "Services", href: "/services", dropdownKey: "services" },
    { label: "Work", href: "/work" },
    { label: "Industries", href: "/industries" },
    { label: "Company", href: "/company", dropdownKey: "company" },
    { label: "Insights", href: "/insights" },
];

const SERVICE_CATEGORIES = [
    {
        id: "ai-ml",
        name: "AI & Machine Learning",
        countLabel: "6 services",
        tagline:
            "Production Artificial Intelligence, ML models and Neural Networks built to scale.",
        metricValue: "98.4%",
        metricLabel: "avg. model accuracy in production*",
        auditLabel: "Get a free AI readiness audit",
        auditHref: "/audit?focus=ai-ml",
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
                <rect x="4" y="4" width="16" height="16" rx="2" />
                <rect x="9" y="9" width="6" height="6" />
                <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
            </svg>
        ),
        items: [
            {
                title: "Machine Learning (ML)",
                description:
                    "Custom supervised and unsupervised ML pipelines using Python and Scikit-learn",
                href: "/services/machine-learning",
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
                        <circle cx="6" cy="6" r="2.5" />
                        <circle cx="18" cy="6" r="2.5" />
                        <circle cx="12" cy="18" r="2.5" />
                        <path d="M8.2 7.5 11 15.8M15.8 7.5 13 15.8M8.5 6h7" />
                    </svg>
                ),
            },
            {
                title: "Deep Learning & Neural Networks",
                description:
                    "Multi-layer Neural Networks and Transformers built with PyTorch, TensorFlow & Keras",
                href: "/services/deep-learning",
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
                        <circle cx="5" cy="7" r="2" />
                        <circle cx="5" cy="17" r="2" />
                        <circle cx="12" cy="5" r="2" />
                        <circle cx="12" cy="12" r="2" />
                        <circle cx="12" cy="19" r="2" />
                        <circle cx="19" cy="12" r="2" />
                        <path d="M7 7l3-1.5M7 7l3 4.5M7 17l3-4.5M7 17l3 1.5M14 5.5l3 5.5M14 12h3M14 18.5l3-5.5" />
                    </svg>
                ),
            },
            {
                title: "Natural Language Processing",
                description:
                    "Semantic search, sentiment analysis and multilingual NLP powered by Hugging Face",
                href: "/services/nlp",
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
                title: "Computer Vision",
                description:
                    "Real-time object detection, OCR, defect inspection and spatial video intelligence",
                href: "/services/computer-vision",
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
                        <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z" />
                        <circle cx="12" cy="12" r="3" />
                    </svg>
                ),
            },
            {
                title: "Predictive Analytics",
                description:
                    "Demand forecasting, churn scoring and risk modeling for proactive decisions",
                href: "/services/predictive-analytics",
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
                title: "MLOps & Model Serving",
                description:
                    "Automated training pipelines, drift monitoring and low-latency GPU inference",
                href: "/services/mlops",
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
        id: "generative-ai",
        name: "Generative AI & LLMs",
        countLabel: "6 services",
        tagline:
            "Custom Large Language Models, RAG architectures and autonomous AI Automation.",
        metricValue: "10×",
        metricLabel: "faster workflow execution with AI*",
        auditLabel: "Get a free GenAI audit",
        auditHref: "/audit?focus=genai",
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
                <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
                <path d="M19 17l.9 2.1L22 20l-2.1.9L19 23l-.9-2.1L16 20l2.1-.9L19 17z" />
            </svg>
        ),
        items: [
            {
                title: "Generative AI Systems",
                description:
                    "Enterprise copilots, multimodal synthesis and domain-tuned AI applications",
                href: "/services/generative-ai",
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
                title: "Large Language Models (LLMs)",
                description:
                    "Fine-tuning, LoRA adaptation and evaluation using OpenAI and Hugging Face",
                href: "/services/llms",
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
                title: "AI Automation & Agents",
                description:
                    "Autonomous multi-agent workflows orchestrated with LangChain and tool APIs",
                href: "/services/ai-automation",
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
                title: "RAG & Vector Search",
                description:
                    "Retrieval-augmented generation over private knowledge bases with citations",
                href: "/services/rag-search",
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
                title: "Conversational AI Copilots",
                description:
                    "Context-aware voice and chat assistants integrated with internal systems",
                href: "/services/conversational-ai",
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
                title: "AI Guardrails & Alignment",
                description:
                    "Hallucination testing, PII redaction, prompt security and model governance",
                href: "/services/ai-guardrails",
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
                        <rect x="4" y="11" width="16" height="10" rx="2" />
                        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                    </svg>
                ),
            },
        ],
    },
    {
        id: "data-science",
        name: "Data Science & Analytics",
        countLabel: "6 services",
        tagline:
            "End-to-end Data Science, Data Analytics and high-throughput pipelines for AI.",
        metricValue: "4.5×",
        metricLabel: "faster data-to-decision velocity*",
        auditLabel: "Get a free Data audit",
        auditHref: "/audit?focus=data",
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
                <path d="M18 20V10M12 20V4M6 20v-6" />
            </svg>
        ),
        items: [
            {
                title: "Data Science",
                description:
                    "Statistical modeling, hypothesis testing and Python workflows with Pandas & NumPy",
                href: "/services/data-science",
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
                        <path d="M9 3h6M10 3v5l-4.5 7.5A2 2 0 0 0 7.2 18.5h9.6a2 2 0 0 0 1.7-3L14 8V3" />
                    </svg>
                ),
            },
            {
                title: "Data Analytics & BI",
                description:
                    "Executive telemetry, cohort analysis and warehouse modeling powered by SQL",
                href: "/services/data-analytics",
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
                title: "Data Engineering & ETL",
                description:
                    "Reliable batch and streaming pipelines built for ML training readiness",
                href: "/services/data-engineering",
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
                        <ellipse cx="12" cy="5" rx="9" ry="3" />
                        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
                        <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
                    </svg>
                ),
            },
            {
                title: "Feature Stores & Lakehouses",
                description:
                    "Unified structured and vector datasets curated for TensorFlow & PyTorch",
                href: "/services/feature-stores",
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
            {
                title: "Anomaly & Fraud Detection",
                description:
                    "Real-time outlier detection across financial, IoT and operational streams",
                href: "/services/anomaly-detection",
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
                        <path d="M12 9v4M12 17h.01" />
                        <path d="M10.3 3.6 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.6a2 2 0 0 0-3.4 0z" />
                    </svg>
                ),
            },
            {
                title: "AI Platform Architecture",
                description:
                    "Scalable Python APIs, GPU orchestration and cloud-native AI infrastructure",
                href: "/services/ai-architecture",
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
        ],
    },
];

const COMPANY_ITEMS = [
    {
        title: "About Us",
        description: "Our AI lab, values and leadership",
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
        description: "Deployed AI systems and ML case studies",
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
        description: "Healthcare, fintech, retail, logistics...",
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
        description: "From data audit to production AI scale",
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
        description: "Advisory, custom models and MLOps...",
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
        description: "Research on LLMs, ML and data science",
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
        description: "Talk to an AI architect today",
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
        description: "Enterprise AI and integration partners",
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
        description: "Support for deployed models & APIs",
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
        name: "Pakistan",
        details: "Pakistan · PKT (UTC+5) · Pakistan, South Asia",
        href: "/contact?office=pakistan",
        flag: (
            <svg viewBox="0 0 24 24" className="h-6 w-6 rounded-full">
                <clipPath id="pk-clip">
                    <circle cx="12" cy="12" r="12" />
                </clipPath>
                <g clipPath="url(#pk-clip)">
                    <rect x="0" y="0" width="6.5" height="24" fill="#FFFFFF" />
                    <rect x="6.5" y="0" width="17.5" height="24" fill="#01411C" />
                    <circle cx="15" cy="12" r="4.6" fill="#FFFFFF" />
                    <circle cx="16.4" cy="11" r="3.8" fill="#01411C" />
                    <polygon
                        points="17.8,9.2 18.3,10.6 19.8,10.6 18.6,11.5 19,12.9 17.8,12 16.6,12.9 17,11.5 15.8,10.6 17.3,10.6"
                        fill="#FFFFFF"
                    />
                </g>
            </svg>
        ),
    },
];

const AI_TECH_STACK = [
    { name: "Python", bg: "bg-[#3776AB]", text: "Py", color: "text-[#FFD43B] text-[10px]" },
    { name: "TensorFlow", bg: "bg-[#FF6F00]", text: "TF", color: "text-white text-[10px]" },
    { name: "PyTorch", bg: "bg-[#EE4C2C]", text: "PT", color: "text-white text-[10px]" },
    { name: "Scikit-learn", bg: "bg-[#F7931E]", text: "SK", color: "text-white text-[10px]" },
    { name: "Keras", bg: "bg-[#D00000]", text: "Ke", color: "text-white text-[10px]" },
    { name: "Hugging Face", bg: "bg-[#FFD21E]", text: "HF", color: "text-[#0A0D18] text-[10px]" },
    { name: "OpenAI", bg: "bg-[#111827] border border-white/20", text: "AI", color: "text-white text-[10px]" },
    { name: "LangChain", bg: "bg-[#1C3C3C]", text: "LC", color: "text-white text-[10px]" },
    { name: "Pandas", bg: "bg-[#150458]", text: "Pd", color: "text-white text-[10px]" },
    { name: "NumPy", bg: "bg-[#4DABCF]", text: "NP", color: "text-white text-[10px]" },
    { name: "SQL", bg: "bg-[#2563EB]", text: "SQL", color: "text-white text-[9px]" },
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
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] bg-gradient-to-r from-[#0B0F17] via-[#0F172A] to-[#0B0F17] px-6 py-3.5 lg:px-8">
            <div className="flex items-center gap-2.5 text-sm text-gray-400">
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 shrink-0 text-[#60A5FA]"
                >
                    <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
                </svg>
                <span>
                    Free AI &amp; data audit: we assess your data pipelines, ML readiness and
                    automation opportunities for a 90-day roadmap.
                </span>
            </div>

            <Link
                href="/audit"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#60A5FA] transition-colors hover:text-[#93C5FD]"
            >
                <span>Get my free AI audit</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
        </div>
    );
}

export default function Header() {
    const [openDropdown, setOpenDropdown] = useState(null);
    const [activeCategoryId, setActiveCategoryId] = useState("ai-ml");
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
        <header className="font-body relative z-50 w-full bg-black px-4 py-4">
            <div
                ref={headerRef}
                onMouseLeave={handleDelayedClose}
                className="relative mx-auto max-w-7xl"
            >
                {/* Top Bar */}
                <div className="flex items-center justify-between rounded-full border border-white/10 bg-gradient-to-r from-[#0B0F17] via-[#0F172A] to-[#172554]/80 p-2 pl-4 shadow-[0_12px_40px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:pl-6 md:pl-8">
                    {/* Brand */}
                    <Link
                        href="/"
                        onClick={() => setOpenDropdown(null)}
                        className="flex items-center gap-3"
                    >
                        <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-[5px] bg-[#000] ring-1 ring-white/15">
                            <Image
                                src={logo}
                                alt="Tensyra logo"
                                sizes="40px"
                                priority
                                className="h-8 w-8 object-cover"
                            />
                        </div>
                        <span className="font-heading text-lg font-bold tracking-widest text-white uppercase">
                            tensyra
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav
                        aria-label="Main navigation"
                        className="hidden items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] p-2 text-sm text-gray-300 md:flex"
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
                                                ? "bg-white/[0.1] font-medium text-white shadow-[0_2px_12px_rgba(0,0,0,0.35)]"
                                                : "hover:bg-white/[0.06] hover:text-white"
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
                                                        ? "rotate-180 text-[#60A5FA]"
                                                        : "group-hover:rotate-180 group-hover:text-[#60A5FA]"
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
                                    className="rounded-full px-5 py-2.5 leading-none transition-all duration-200 hover:bg-white/[0.06] hover:text-white"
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
                            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-gray-300 transition-colors hover:border-[#2563EB] hover:text-white"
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
                            className="group font-heading relative isolate flex items-center gap-3 overflow-hidden rounded-full bg-[#2563EB] py-1.5 pr-1.5 pl-5 text-sm font-medium text-white shadow-[0_4px_16px_rgba(37,99,235,0.35)] transition-all duration-300 hover:bg-[#1D4ED8] hover:shadow-[0_4px_20px_rgba(37,99,235,0.5)]"
                        >
                            <span
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 z-0 -translate-x-[130%] -skew-x-[20deg] bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[130%]"
                            />

                            <span className="relative z-10">Get Free AI Audit</span>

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
                        className="absolute top-full right-0 left-0 mt-3 overflow-hidden rounded-[28px] border border-white/[0.09] bg-[#0B0F17]/95 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.8)] backdrop-blur-xl"
                    >
                        <div className="grid grid-cols-1 lg:grid-cols-[270px_1fr]">
                            {/* Left Sidebar */}
                            <div className="flex flex-col justify-between border-b border-white/[0.07] bg-gradient-to-b from-[#0B0F17] to-[#0F172A]/60 p-6 lg:border-r lg:border-b-0">
                                <div>
                                    <p className="mb-4 px-2 text-[11px] font-semibold tracking-[0.18em] text-gray-500 uppercase">
                                        AI Services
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
                                                    className={`group flex w-full cursor-pointer items-center justify-between rounded-2xl border p-3 text-left transition-all duration-200 ${isActive
                                                            ? "border-[#2563EB] bg-[#2563EB] text-white shadow-[0_6px_20px_rgba(37,99,235,0.3)]"
                                                            : "border-transparent text-white hover:border-[#2563EB]/40 hover:bg-[#2563EB]/[0.12] hover:text-[#60A5FA]"
                                                        }`}
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <span
                                                            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors ${isActive
                                                                    ? "bg-white text-[#2563EB]"
                                                                    : "border border-[#2563EB]/30 bg-[#2563EB]/15 text-[#60A5FA] group-hover:border-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white"
                                                                }`}
                                                        >
                                                            {cat.sidebarIcon}
                                                        </span>
                                                        <div>
                                                            <div className="font-heading text-sm font-semibold">
                                                                {cat.name}
                                                            </div>
                                                            <div
                                                                className={`text-xs ${isActive
                                                                        ? "text-blue-100"
                                                                        : "text-gray-400"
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
                                                            className="h-4 w-4 text-white"
                                                        >
                                                            <path d="M5 12h14" />
                                                            <path d="m13 6 6 6-6 6" />
                                                        </svg>
                                                    ) : (
                                                        <ArrowUpRight className="h-3.5 w-3.5 text-gray-500" />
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
                                        className="inline-flex items-center gap-1.5 px-2 text-sm font-medium text-[#60A5FA] transition-colors hover:text-[#93C5FD]"
                                    >
                                        <span>All 18 AI services</span>
                                        <ArrowUpRight className="h-3.5 w-3.5" />
                                    </Link>
                                </div>
                            </div>

                            {/* Right Content */}
                            <div className="p-6 lg:p-8">
                                {/* Category Header */}
                                <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
                                    <div>
                                        <h3 className="font-heading text-2xl font-bold text-white">
                                            {activeCategory.name}
                                        </h3>
                                        <p className="mt-1 text-sm text-gray-400">
                                            {activeCategory.tagline}
                                        </p>
                                    </div>

                                    <div className="text-left sm:text-right">
                                        <div className="font-heading text-2xl font-bold text-[#60A5FA]">
                                            {activeCategory.metricValue}
                                        </div>
                                        <div className="text-xs text-gray-400">
                                            {activeCategory.metricLabel}
                                        </div>
                                    </div>
                                </div>

                                {/* 6 Service Cards (border & icon badge turn #2563EB on hover) */}
                                <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 xl:grid-cols-3">
                                    {activeCategory.items.map((item) => (
                                        <Link
                                            key={item.title}
                                            href={item.href}
                                            onClick={() => setOpenDropdown(null)}
                                            className="group relative flex items-start gap-3.5 rounded-2xl border border-white/[0.08] bg-[#0F1522] p-4 transition-colors duration-200 hover:border-[#2563EB]"
                                        >
                                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#2563EB]/25 bg-[#2563EB]/10 text-[#60A5FA] transition-colors duration-200 group-hover:border-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white">
                                                {item.icon}
                                            </span>

                                            <div className="min-w-0 flex-1 pr-4">
                                                <div className="font-heading text-[15px] font-semibold text-white">
                                                    {item.title}
                                                </div>
                                                <p className="mt-1 text-xs leading-relaxed text-gray-400">
                                                    {item.description}
                                                </p>
                                            </div>

                                            <ArrowUpRight className="absolute top-4 right-4 h-3.5 w-3.5 text-gray-500" />
                                        </Link>
                                    ))}
                                </div>

                                {/* AI Tech Stack Bar */}
                                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.03] px-5 py-3">
                                    <div className="flex flex-wrap items-center gap-4">
                                        <span className="text-[11px] font-semibold tracking-[0.16em] text-gray-500 uppercase">
                                            AI Tech Stack
                                        </span>
                                        <div className="flex flex-wrap items-center -space-x-1.5">
                                            {AI_TECH_STACK.map((tech) => (
                                                <span
                                                    key={tech.name}
                                                    title={tech.name}
                                                    aria-label={tech.name}
                                                    className={`flex h-7 w-7 items-center justify-center rounded-full font-semibold shadow-sm ring-2 ring-[#0B0F17] ${tech.bg} ${tech.color}`}
                                                >
                                                    {tech.text}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <Link
                                        href={activeCategory.auditHref}
                                        onClick={() => setOpenDropdown(null)}
                                        className="inline-flex items-center gap-1.5 text-sm font-medium text-white transition-colors hover:text-[#60A5FA]"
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
                        className="absolute top-full right-0 left-0 mt-3 overflow-hidden rounded-[28px] border border-white/[0.09] bg-[#0B0F17]/95 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.8)] backdrop-blur-xl"
                    >
                        <div className="grid grid-cols-1 gap-8 p-6 lg:grid-cols-[1.05fr_1fr] lg:p-8">
                            {/* Left: Company Links (border-only box hover) */}
                            <div>
                                <p className="mb-5 text-[11px] font-semibold tracking-[0.18em] text-gray-500 uppercase">
                                    Company
                                </p>

                                <div className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
                                    {COMPANY_ITEMS.map((item) => (
                                        <Link
                                            key={item.title}
                                            href={item.href}
                                            onClick={() => setOpenDropdown(null)}
                                            className="group -m-2 flex items-start gap-3.5 rounded-2xl border border-transparent p-2 transition-colors duration-200 hover:border-[#2563EB]"
                                        >
                                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#2563EB]/25 bg-[#2563EB]/10 text-[#60A5FA] transition-colors duration-200 group-hover:border-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white">
                                                {item.icon}
                                            </span>
                                            <div className="min-w-0">
                                                <div className="font-heading text-[15px] font-semibold text-white">
                                                    {item.title}
                                                </div>
                                                <p className="mt-0.5 truncate text-xs text-gray-400">
                                                    {item.description}
                                                </p>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </div>

                            {/* Right: Our Offices (border-only box hover) */}
                            <div>
                                <p className="mb-5 text-[11px] font-semibold tracking-[0.18em] text-gray-500 uppercase">
                                    Our Offices
                                </p>

                                <div className="space-y-3.5">
                                    {OFFICES.map((office) => (
                                        <Link
                                            key={office.name}
                                            href={office.href}
                                            onClick={() => setOpenDropdown(null)}
                                            className="flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#0F1522] px-5 py-4 transition-colors duration-200 hover:border-[#2563EB]"
                                        >
                                            <div className="flex min-w-0 items-center gap-4">
                                                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04]">
                                                    {office.flag}
                                                </span>
                                                <div className="min-w-0">
                                                    <div className="font-heading text-[15px] font-semibold text-white">
                                                        {office.name}
                                                    </div>
                                                    <p className="mt-0.5 truncate text-xs text-gray-400">
                                                        {office.details}
                                                    </p>
                                                </div>
                                            </div>

                                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-gray-500" />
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