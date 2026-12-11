'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Montserrat, Open_Sans } from 'next/font/google';
import {
    AUDIT_BANNER,
    COMPANY_LINKS,
    HEADER_ACTIONS,
    MOBILE_LINKS,
    NAV_ITEMS,
    OFFICES,
    SERVICE_CATEGORIES,
} from '@/app/Data/HeaderData';

const montserrat = Montserrat({
    subsets: ['latin'],
    weight: ['500', '600', '700', '800'],
    variable: '--font-montserrat',
});

const openSans = Open_Sans({
    subsets: ['latin'],
    weight: ['400', '500', '600'],
    variable: '--font-open-sans',
});

const IconBase = ({ className = 'h-4 w-4', children }) => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
    >
        {children}
    </svg>
);

const DartArrow = ({ className = 'h-3.5 w-3.5' }) => (
    <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
    >
        <polygon points="4 3 21 12 4 21 8.8 12 4 3" />
    </svg>
);

const ArrowRight = ({ className }) => (
    <IconBase className={className}>
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
    </IconBase>
);

const ArrowUpRight = ({ className }) => (
    <IconBase className={className}>
        <path d="M7 7h10v10" />
        <path d="M7 17 17 7" />
    </IconBase>
);

const ChevronDown = ({ className }) => (
    <IconBase className={className}>
        <path d="m6 9 6 6 6-6" />
    </IconBase>
);

const ChevronUp = ({ className }) => (
    <IconBase className={className}>
        <path d="m18 15-6-6-6 6" />
    </IconBase>
);

const Lock = ({ className }) => (
    <IconBase className={className}>
        <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </IconBase>
);

const Menu = ({ className }) => (
    <IconBase className={className}>
        <line x1="4" x2="20" y1="12" y2="12" />
        <line x1="4" x2="20" y1="6" y2="6" />
        <line x1="4" x2="20" y1="18" y2="18" />
    </IconBase>
);

const X = ({ className }) => (
    <IconBase className={className}>
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" />
    </IconBase>
);

const Brain = ({ className }) => (
    <IconBase className={className}>
        <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
        <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
        <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" />
        <path d="M12 18v-5" />
    </IconBase>
);

const Network = ({ className }) => (
    <IconBase className={className}>
        <rect x="16" y="16" width="6" height="6" rx="1" />
        <rect x="2" y="16" width="6" height="6" rx="1" />
        <rect x="9" y="2" width="6" height="6" rx="1" />
        <path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" />
        <path d="M12 12V8" />
    </IconBase>
);

const Sparkles = ({ className }) => (
    <IconBase className={className}>
        <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
    </IconBase>
);

const Eye = ({ className }) => (
    <IconBase className={className}>
        <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
        <circle cx="12" cy="12" r="3" />
    </IconBase>
);

const AudioLines = ({ className }) => (
    <IconBase className={className}>
        <path d="M2 10v3" />
        <path d="M6 6v11" />
        <path d="M10 3v18" />
        <path d="M14 8v7" />
        <path d="M18 5v13" />
        <path d="M22 10v3" />
    </IconBase>
);

const GitBranch = ({ className }) => (
    <IconBase className={className}>
        <line x1="6" x2="6" y1="3" y2="15" />
        <circle cx="18" cy="6" r="3" />
        <circle cx="6" cy="18" r="3" />
        <path d="M18 9a9 9 0 0 1-9 9" />
    </IconBase>
);

const Gauge = ({ className }) => (
    <IconBase className={className}>
        <path d="m12 14 4-4" />
        <path d="M3.34 19a10 10 0 1 1 17.32 0" />
    </IconBase>
);

const ClipboardCheck = ({ className }) => (
    <IconBase className={className}>
        <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
        <path d="m9 14 2 2 4-4" />
    </IconBase>
);

const Cloud = ({ className }) => (
    <IconBase className={className}>
        <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
    </IconBase>
);

const Plug = ({ className }) => (
    <IconBase className={className}>
        <path d="M12 22v-5" />
        <path d="M9 8V2" />
        <path d="M15 8V2" />
        <path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" />
    </IconBase>
);

const ShieldCheck = ({ className }) => (
    <IconBase className={className}>
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        <path d="m9 12 2 2 4-4" />
    </IconBase>
);

const BarChart3 = ({ className }) => (
    <IconBase className={className}>
        <path d="M3 3v18h18" />
        <path d="M18 17V9" />
        <path d="M13 17V5" />
        <path d="M8 17v-3" />
    </IconBase>
);

const Layers = ({ className }) => (
    <IconBase className={className}>
        <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
        <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
        <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
    </IconBase>
);

const Cpu = ({ className }) => (
    <IconBase className={className}>
        <rect width="16" height="16" x="4" y="4" rx="2" />
        <rect width="6" height="6" x="9" y="9" rx="1" />
        <path d="M15 2v2" />
        <path d="M15 20v2" />
        <path d="M2 15h2" />
        <path d="M2 9h2" />
        <path d="M20 15h2" />
        <path d="M20 9h2" />
        <path d="M9 2v2" />
        <path d="M9 20v2" />
    </IconBase>
);

const Code2 = ({ className }) => (
    <IconBase className={className}>
        <path d="m18 16 4-4-4-4" />
        <path d="m6 8-4 4 4 4" />
        <path d="m14.5 4-5 16" />
    </IconBase>
);

const Bot = ({ className }) => (
    <IconBase className={className}>
        <path d="M12 8V4H8" />
        <rect width="16" height="12" x="4" y="8" rx="2" />
        <path d="M2 14h2" />
        <path d="M20 14h2" />
        <path d="M15 13v2" />
        <path d="M9 13v2" />
    </IconBase>
);

const Database = ({ className }) => (
    <IconBase className={className}>
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5V19A9 3 0 0 0 21 19V5" />
        <path d="M3 12A9 3 0 0 0 21 12" />
    </IconBase>
);

const Flame = ({ className }) => (
    <IconBase className={className}>
        <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
    </IconBase>
);

const Terminal = ({ className }) => (
    <IconBase className={className}>
        <polyline points="4 17 10 11 4 5" />
        <line x1="12" x2="20" y1="19" y2="19" />
    </IconBase>
);

const Box = ({ className }) => (
    <IconBase className={className}>
        <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
        <path d="m3.3 7 8.7 5 8.7-5" />
        <path d="M12 22V12" />
    </IconBase>
);

const AuditGridMark = ({ className = 'h-3.5 w-3.5' }) => (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden="true">
        <rect x="7" y="1" width="2.2" height="2.2" rx="0.5" />
        <rect x="7" y="12.8" width="2.2" height="2.2" rx="0.5" />
        <rect x="1" y="7" width="2.2" height="2.2" rx="0.5" />
        <rect x="12.8" y="7" width="2.2" height="2.2" rx="0.5" />
        <rect x="4" y="4" width="2" height="2" rx="0.4" />
        <rect x="10" y="4" width="2" height="2" rx="0.4" />
        <rect x="4" y="10" width="2" height="2" rx="0.4" />
        <rect x="10" y="10" width="2" height="2" rx="0.4" />
    </svg>
);

const InfoCircle = ({ className }) => (
    <IconBase className={className}>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 16v-4" />
        <path d="M12 8h.01" />
    </IconBase>
);

const Trophy = ({ className }) => (
    <IconBase className={className}>
        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
        <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
        <path d="M4 22h16" />
        <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
        <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
        <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
    </IconBase>
);

const Building2 = ({ className }) => (
    <IconBase className={className}>
        <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
        <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
        <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
        <path d="M10 6h4" />
        <path d="M10 10h4" />
        <path d="M10 14h4" />
        <path d="M10 18h4" />
    </IconBase>
);

const RefreshCw = ({ className }) => (
    <IconBase className={className}>
        <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
        <path d="M21 3v5h-5" />
        <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
        <path d="M8 16H3v5" />
    </IconBase>
);

const Briefcase = ({ className }) => (
    <IconBase className={className}>
        <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        <rect width="20" height="14" x="2" y="6" rx="2" />
    </IconBase>
);

const BookOpen = ({ className }) => (
    <IconBase className={className}>
        <path d="M12 7v14" />
        <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
    </IconBase>
);

const Headphones = ({ className }) => (
    <IconBase className={className}>
        <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
    </IconBase>
);

const Compass = ({ className }) => (
    <IconBase className={className}>
        <circle cx="12" cy="12" r="10" />
        <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </IconBase>
);

const Users = ({ className }) => (
    <IconBase className={className}>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </IconBase>
);

const HelpCircle = ({ className }) => (
    <IconBase className={className}>
        <circle cx="12" cy="12" r="10" />
        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
        <path d="M12 17h.01" />
    </IconBase>
);

const USFlag = () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5 rounded-full" aria-hidden="true">
        <clipPath id="us-flag">
            <circle cx="12" cy="12" r="11" />
        </clipPath>
        <g clipPath="url(#us-flag)">
            <rect width="24" height="24" fill="#E2E8F0" />
            <rect y="0" width="24" height="2" fill="#DC2626" />
            <rect y="4" width="24" height="2" fill="#DC2626" />
            <rect y="8" width="24" height="2" fill="#DC2626" />
            <rect y="12" width="24" height="2" fill="#DC2626" />
            <rect y="16" width="24" height="2" fill="#DC2626" />
            <rect y="20" width="24" height="2" fill="#DC2626" />
            <rect width="12" height="12" fill="#1E3A8A" />
            <circle cx="3.5" cy="3.5" r="0.8" fill="#E2E8F0" />
            <circle cx="6.5" cy="3.5" r="0.8" fill="#E2E8F0" />
            <circle cx="9.5" cy="3.5" r="0.8" fill="#E2E8F0" />
            <circle cx="5" cy="6" r="0.8" fill="#E2E8F0" />
            <circle cx="8" cy="6" r="0.8" fill="#E2E8F0" />
            <circle cx="3.5" cy="8.5" r="0.8" fill="#E2E8F0" />
            <circle cx="6.5" cy="8.5" r="0.8" fill="#E2E8F0" />
            <circle cx="9.5" cy="8.5" r="0.8" fill="#E2E8F0" />
        </g>
    </svg>
);

const UAEFlag = () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5 rounded-full" aria-hidden="true">
        <clipPath id="uae-flag">
            <circle cx="12" cy="12" r="11" />
        </clipPath>
        <g clipPath="url(#uae-flag)">
            <rect y="0" width="24" height="8" fill="#16A34A" />
            <rect y="8" width="24" height="8" fill="#E2E8F0" />
            <rect y="16" width="24" height="8" fill="#09090B" />
            <rect x="0" y="0" width="7" height="24" fill="#DC2626" />
        </g>
    </svg>
);

const PakistanFlag = () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5 rounded-full" aria-hidden="true">
        <clipPath id="pakistan-flag">
            <circle cx="12" cy="12" r="11" />
        </clipPath>
        <g clipPath="url(#pakistan-flag)">
            <rect x="0" y="0" width="7" height="24" fill="#F8FAFC" />
            <rect x="7" y="0" width="17" height="24" fill="#15803D" />
            <circle cx="15.2" cy="12" r="4.2" fill="#F8FAFC" />
            <circle cx="16.4" cy="11.2" r="3.5" fill="#15803D" />
            <polygon
                points="17.6,8.2 18,9.2 19,9.2 18.2,9.8 18.5,10.8 17.6,10.2 16.7,10.8 17,9.8 16.2,9.2 17.2,9.2"
                fill="#F8FAFC"
            />
        </g>
    </svg>
);

const ICON_MAP = {
    brain: Brain,
    network: Network,
    sparkles: Sparkles,
    bot: Bot,
    eye: Eye,
    audioLines: AudioLines,
    gitBranch: GitBranch,
    barChart3: BarChart3,
    database: Database,
    gauge: Gauge,
    clipboardCheck: ClipboardCheck,
    layers: Layers,
    code2: Code2,
    cloud: Cloud,
    plug: Plug,
    cpu: Cpu,
    shieldCheck: ShieldCheck,
    users: Users,
    infoCircle: InfoCircle,
    trophy: Trophy,
    building2: Building2,
    refreshCw: RefreshCw,
    briefcase: Briefcase,
    bookOpen: BookOpen,
    headphones: Headphones,
    compass: Compass,
    helpCircle: HelpCircle,
};

const FLAG_MAP = {
    us: USFlag,
    uae: UAEFlag,
    pakistan: PakistanFlag,
};

const CORE_AI_STACK = [
    { title: 'PyTorch & Deep Learning', Icon: Flame },
    { title: 'Python & FastAPI', Icon: Terminal },
    { title: 'LLMs & Foundation Models', Icon: Sparkles },
    { title: 'CUDA & GPU Compute', Icon: Cpu },
    { title: 'Docker & Kubernetes', Icon: Box },
    { title: 'MLOps Pipelines', Icon: GitBranch },
    { title: 'Vector & Feature Stores', Icon: Database },
];

export default function Header() {
    const [activeMenu, setActiveMenu] = useState(null);
    const [activeCategory, setActiveCategory] = useState('ai-ml');
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [mobileExpandedCategory, setMobileExpandedCategory] = useState(null);
    const [isScrolled, setIsScrolled] = useState(false);

    const headerWrapperRef = useRef(null);
    const closeTimeoutRef = useRef(null);

    const isServicesOpen = activeMenu === 'services';
    const isCompanyOpen = activeMenu === 'company';

    const currentCategory =
        SERVICE_CATEGORIES.find((cat) => cat.key === activeCategory) ||
        SERVICE_CATEGORIES[0];

    const clearCloseTimeout = () => {
        if (closeTimeoutRef.current) {
            clearTimeout(closeTimeoutRef.current);
            closeTimeoutRef.current = null;
        }
    };

    const openMenu = (menuName) => {
        clearCloseTimeout();
        setActiveMenu(menuName);
    };

    const toggleMenu = (menuName) => {
        clearCloseTimeout();
        setActiveMenu((prev) => (prev === menuName ? null : menuName));
    };

    const handleMouseLeaveHeaderArea = () => {
        clearCloseTimeout();
        closeTimeoutRef.current = setTimeout(() => {
            setActiveMenu(null);
        }, 160);
    };

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 12);
        };

        const handleClickOutside = (event) => {
            if (
                headerWrapperRef.current &&
                !headerWrapperRef.current.contains(event.target)
            ) {
                setActiveMenu(null);
            }
        };

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setActiveMenu(null);
                setIsMobileMenuOpen(false);
            }
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            clearCloseTimeout();
            window.removeEventListener('scroll', handleScroll);
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    return (
        <header
            className={`${montserrat.variable} ${openSans.variable} fixed inset-x-0 top-0 z-50 border-b border-white/[0.08] px-4 py-3 transition-colors duration-200 sm:px-8 sm:py-3.5 ${isScrolled ? 'bg-[#000000]/75 backdrop-blur-xl' : 'bg-[#000000]'
                }`}
            style={{ fontFamily: 'var(--font-open-sans), sans-serif' }}
        >
            <div
                ref={headerWrapperRef}
                className="relative mx-auto max-w-[1220px]"
                onMouseLeave={handleMouseLeaveHeaderArea}
            >
                {/* Top Bar */}
                <div className="flex h-[52px] items-center justify-between gap-4">
                    {/* Left: Crisp White Logo */}
                    <Link
                        href="/"
                        className="group flex shrink-0 items-center gap-2.5 focus:outline-none"
                        aria-label="YUGVANT Home"
                    >
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.12] bg-[#000000] transition-colors group-hover:border-white/30">
                            <svg
                                viewBox="0 0 28 28"
                                fill="none"
                                className="h-4 w-4"
                                aria-hidden="true"
                            >
                                <path
                                    d="M7.5 7.5L14 15.2L20.5 7.5"
                                    stroke="#FFFFFF"
                                    strokeWidth="2.8"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                                <path
                                    d="M14 15.2V22"
                                    stroke="#FFFFFF"
                                    strokeWidth="2.8"
                                    strokeLinecap="round"
                                />
                                <circle cx="20.5" cy="7.5" r="2.1" fill="#FFFFFF" />
                            </svg>
                        </span>
                        <span
                            className="text-[15px] font-bold tracking-[0.16em] text-white sm:text-[15.5px]"
                            style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}
                        >
                            YUGVANT
                        </span>
                    </Link>

                    {/* Center: Floating Pill with Hover Bubble Effect on Every Link */}
                    <nav
                        aria-label="Primary Navigation"
                        className={`hidden items-center gap-1 rounded-full border border-white/[0.12] p-1 lg:flex ${isScrolled ? 'bg-[#000000]/60' : 'bg-[#000000]'
                            }`}
                    >
                        {NAV_ITEMS.map((item) => {
                            if (item.type === 'dropdown') {
                                const isOpen = activeMenu === item.menuKey;
                                return (
                                    <button
                                        key={item.label}
                                        type="button"
                                        onMouseEnter={() => openMenu(item.menuKey)}
                                        onClick={() => toggleMenu(item.menuKey)}
                                        aria-expanded={isOpen}
                                        aria-haspopup="true"
                                        className={`flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-[13px] font-medium transition-all duration-150 ${isOpen
                                                ? 'border-white/[0.14] bg-white/[0.08] text-white'
                                                : 'border-transparent text-zinc-400 hover:border-white/[0.12] hover:bg-white/[0.08] hover:text-white'
                                            }`}
                                        style={{
                                            fontFamily: 'var(--font-montserrat), sans-serif',
                                        }}
                                    >
                                        <span>{item.label}</span>
                                        {isOpen ? (
                                            <ChevronUp className="h-3.5 w-3.5 text-white" />
                                        ) : (
                                            <ChevronDown className="h-3.5 w-3.5 text-white" />
                                        )}
                                    </button>
                                );
                            }

                            return (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    onMouseEnter={() => setActiveMenu(null)}
                                    className="rounded-full border border-transparent px-4 py-1.5 text-[13px] font-medium text-zinc-400 transition-all duration-150 hover:border-white/[0.12] hover:bg-white/[0.08] hover:text-white"
                                    style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}
                                >
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Right: Client Portal + Blue CTA Button (Desktop) & Circular Toggle (Mobile) */}
                    <div className="flex items-center gap-2.5">
                        <Link
                            href={HEADER_ACTIONS.portal.href}
                            aria-label={HEADER_ACTIONS.portal.label}
                            title={HEADER_ACTIONS.portal.label}
                            className="hidden h-9 w-9 items-center justify-center rounded-xl border border-white/[0.12] bg-[#000000] text-white transition-colors hover:border-white/30 lg:flex"
                        >
                            <Lock className="h-4 w-4 text-white" />
                        </Link>

                        <Link
                            href={HEADER_ACTIONS.cta.href}
                            className="group hidden items-center gap-2.5 rounded-full bg-[#1D4ED8] py-1.5 pl-4 pr-1.5 text-[12.5px] font-semibold text-white transition-colors duration-150 hover:bg-[#1E40AF] lg:inline-flex"
                            style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}
                        >
                            <span>{HEADER_ACTIONS.cta.label}</span>
                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#1D4ED8] transition-colors duration-150 group-hover:text-[#1E40AF]">
                                <DartArrow className="h-3.5 w-3.5 translate-x-[0.5px] transition-transform duration-150 group-hover:translate-x-0.5" />
                            </span>
                        </Link>

                        <button
                            type="button"
                            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                            aria-expanded={isMobileMenuOpen}
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.14] bg-[#000000] text-white transition-colors hover:border-[#1D4ED8] lg:hidden"
                        >
                            {isMobileMenuOpen ? (
                                <X className="h-4 w-4 text-white" />
                            ) : (
                                <Menu className="h-4 w-4 text-white" />
                            )}
                        </button>
                    </div>
                </div>

                {/* Desktop & Tablet Mega Menu Container */}
                <div
                    onMouseEnter={clearCloseTimeout}
                    className={`hidden transition-all duration-150 ease-out lg:block ${activeMenu
                            ? 'pointer-events-auto translate-y-0 opacity-100'
                            : 'pointer-events-none -translate-y-1.5 opacity-0'
                        }`}
                    aria-hidden={!activeMenu}
                >
                    {/* 1. SERVICES MEGA MENU */}
                    {isServicesOpen && (
                        <div className="mt-3 overflow-hidden rounded-[24px] border border-white/[0.12] bg-[#000000]">
                            <div className="flex flex-col md:flex-row">
                                {/* Left Sidebar */}
                                <aside className="flex w-full shrink-0 flex-col justify-between border-b border-white/[0.08] bg-[#000000] p-6 md:w-[255px] md:border-b-0 md:border-r lg:w-[270px]">
                                    <div>
                                        <p
                                            className="mb-4 px-2 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-zinc-500"
                                            style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}
                                        >
                                            Capabilities
                                        </p>

                                        <div className="space-y-1.5">
                                            {SERVICE_CATEGORIES.map((category) => {
                                                const isActive = category.key === activeCategory;
                                                const CategoryIcon = ICON_MAP[category.icon] || Brain;

                                                return (
                                                    <button
                                                        key={category.key}
                                                        type="button"
                                                        onClick={() => setActiveCategory(category.key)}
                                                        onMouseEnter={() => setActiveCategory(category.key)}
                                                        className={`group flex w-full items-center justify-between rounded-2xl border px-3.5 py-3 text-left transition-colors duration-150 ${isActive
                                                                ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                                                                : 'border-transparent bg-[#000000] text-zinc-400 hover:border-[#1D4ED8] hover:text-[#1D4ED8]'
                                                            }`}
                                                    >
                                                        <div className="flex items-center gap-3">
                                                            <span
                                                                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border text-white transition-colors ${isActive
                                                                        ? 'border-white/25 bg-white/15'
                                                                        : 'border-white/[0.08] bg-[#000000] group-hover:border-[#1D4ED8]'
                                                                    }`}
                                                            >
                                                                <CategoryIcon className="h-4 w-4 text-white" />
                                                            </span>
                                                            <div>
                                                                <div
                                                                    className={`text-[13.5px] font-semibold leading-tight transition-colors ${isActive
                                                                            ? 'text-white'
                                                                            : 'text-zinc-300 group-hover:text-[#1D4ED8]'
                                                                        }`}
                                                                    style={{
                                                                        fontFamily:
                                                                            'var(--font-montserrat), sans-serif',
                                                                    }}
                                                                >
                                                                    {category.label}
                                                                </div>
                                                                <div
                                                                    className={`mt-0.5 text-[11.5px] transition-colors ${isActive
                                                                            ? 'text-blue-100'
                                                                            : 'text-zinc-500 group-hover:text-[#1D4ED8]/80'
                                                                        }`}
                                                                >
                                                                    {category.countLabel}
                                                                </div>
                                                            </div>
                                                        </div>

                                                        {isActive ? (
                                                            <ArrowRight className="h-4 w-4 text-white" />
                                                        ) : (
                                                            <ArrowUpRight className="h-3.5 w-3.5 text-white" />
                                                        )}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div className="mt-8 px-2">
                                        <Link
                                            href="/services"
                                            onClick={() => setActiveMenu(null)}
                                            className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-white transition-colors hover:text-[#1D4ED8]"
                                            style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}
                                        >
                                            <span>All 18 capabilities</span>
                                            <ArrowUpRight className="h-3.5 w-3.5 text-white" />
                                        </Link>
                                    </div>
                                </aside>

                                {/* Right Main Content */}
                                <div className="flex-1 bg-[#000000] p-6 lg:p-7">
                                    <div className="flex items-start justify-between gap-4">
                                        <div>
                                            <h3
                                                className="text-[22px] font-bold tracking-tight text-white"
                                                style={{
                                                    fontFamily: 'var(--font-montserrat), sans-serif',
                                                }}
                                            >
                                                {currentCategory.heading}
                                            </h3>
                                            <p className="mt-1 text-[13px] text-zinc-400">
                                                {currentCategory.description}
                                            </p>
                                        </div>

                                        <div className="shrink-0 text-right">
                                            <div
                                                className="text-[24px] font-extrabold leading-none text-white"
                                                style={{
                                                    fontFamily: 'var(--font-montserrat), sans-serif',
                                                }}
                                            >
                                                {currentCategory.metricValue}
                                            </div>
                                            <div className="mt-1 text-[10.5px] text-zinc-500">
                                                {currentCategory.metricLabel}
                                            </div>
                                        </div>
                                    </div>

                                    {/* 3x2 Grid — Border-Only Blue Hover + White Icons */}
                                    <div className="mt-5 grid grid-cols-2 gap-3 xl:grid-cols-3">
                                        {currentCategory.services.map((service) => {
                                            const ServiceIcon = ICON_MAP[service.icon] || Brain;
                                            return (
                                                <Link
                                                    key={service.title}
                                                    href={service.href}
                                                    onClick={() => setActiveMenu(null)}
                                                    className="group relative flex items-start gap-3.5 rounded-2xl border border-white/[0.08] bg-[#000000] p-4 transition-colors duration-150 hover:border-[#1D4ED8]"
                                                >
                                                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-[#000000] text-white transition-colors duration-150 group-hover:border-[#1D4ED8] group-hover:bg-[#1D4ED8]">
                                                        <ServiceIcon className="h-4 w-4 text-white" />
                                                    </span>

                                                    <div className="min-w-0 pr-4">
                                                        <h4
                                                            className="text-[13.5px] font-semibold text-white"
                                                            style={{
                                                                fontFamily:
                                                                    'var(--font-montserrat), sans-serif',
                                                            }}
                                                        >
                                                            {service.title}
                                                        </h4>
                                                        <p className="mt-1 text-[11.5px] leading-[1.45] text-zinc-400">
                                                            {service.description}
                                                        </p>
                                                    </div>

                                                    <ArrowUpRight className="absolute right-3.5 top-3.5 h-3.5 w-3.5 text-white" />
                                                </Link>
                                            );
                                        })}
                                    </div>

                                    {/* Core AI Stack Row — Pure White Overlapping Icons */}
                                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-[#000000] px-4 py-2.5">
                                        <div className="flex items-center gap-3.5">
                                            <span
                                                className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-zinc-500"
                                                style={{
                                                    fontFamily: 'var(--font-montserrat), sans-serif',
                                                }}
                                            >
                                                Core AI Stack
                                            </span>

                                            <div className="flex items-center -space-x-1">
                                                {CORE_AI_STACK.map(({ title, Icon }) => (
                                                    <span
                                                        key={title}
                                                        title={title}
                                                        className="relative flex h-7 w-7 items-center justify-center rounded-full border border-white/[0.14] bg-[#000000] text-white transition-colors hover:z-10 hover:border-[#1D4ED8]"
                                                    >
                                                        <Icon className="h-3.5 w-3.5 text-white" />
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        <Link
                                            href={AUDIT_BANNER.href}
                                            onClick={() => setActiveMenu(null)}
                                            className="inline-flex items-center gap-1 text-[12px] font-semibold text-white transition-colors hover:text-[#1D4ED8]"
                                            style={{
                                                fontFamily: 'var(--font-montserrat), sans-serif',
                                            }}
                                        >
                                            <span>{currentCategory.ctaText}</span>
                                            <ArrowUpRight className="h-3.5 w-3.5 text-white" />
                                        </Link>
                                    </div>
                                </div>
                            </div>

                            {/* Bottom Footer Strip */}
                            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] bg-[#000000] px-7 py-3.5">
                                <div className="flex items-center gap-2 text-[12.5px] text-zinc-400">
                                    <AuditGridMark className="h-3.5 w-3.5 shrink-0 text-white" />
                                    <span>{AUDIT_BANNER.text}</span>
                                </div>

                                <Link
                                    href={AUDIT_BANNER.href}
                                    onClick={() => setActiveMenu(null)}
                                    className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-white transition-colors hover:text-[#1D4ED8]"
                                    style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}
                                >
                                    <span>{AUDIT_BANNER.ctaText}</span>
                                    <ArrowUpRight className="h-3.5 w-3.5 text-white" />
                                </Link>
                            </div>
                        </div>
                    )}

                    {/* 2. COMPANY MEGA MENU */}
                    {isCompanyOpen && (
                        <div className="mt-3 overflow-hidden rounded-[24px] border border-white/[0.12] bg-[#000000]">
                            <div className="grid grid-cols-1 lg:grid-cols-12">
                                {/* Left Column: COMPANY */}
                                <div className="bg-[#000000] p-6 lg:col-span-6 lg:p-7">
                                    <p
                                        className="mb-4 px-2 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-zinc-500"
                                        style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}
                                    >
                                        Company
                                    </p>

                                    <div className="grid grid-cols-2 gap-x-2.5 gap-y-1.5">
                                        {COMPANY_LINKS.map((item) => {
                                            const ItemIcon = ICON_MAP[item.icon] || InfoCircle;
                                            return (
                                                <Link
                                                    key={item.title}
                                                    href={item.href}
                                                    onClick={() => setActiveMenu(null)}
                                                    className="group flex items-start gap-3 rounded-2xl border border-transparent bg-[#000000] p-2.5 transition-colors duration-150 hover:border-[#1D4ED8]"
                                                >
                                                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-[#000000] text-white transition-colors duration-150 group-hover:border-[#1D4ED8] group-hover:bg-[#1D4ED8]">
                                                        <ItemIcon className="h-4 w-4 text-white" />
                                                    </span>

                                                    <div className="min-w-0">
                                                        <div
                                                            className="text-[13.5px] font-semibold text-white"
                                                            style={{
                                                                fontFamily:
                                                                    'var(--font-montserrat), sans-serif',
                                                            }}
                                                        >
                                                            {item.title}
                                                        </div>
                                                        <p className="mt-0.5 truncate text-[11.5px] text-zinc-400">
                                                            {item.description}
                                                        </p>
                                                    </div>
                                                </Link>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Right Column: OUR OFFICES */}
                                <div className="border-t border-white/[0.08] bg-[#000000] p-6 lg:col-span-6 lg:border-l lg:border-t-0 lg:p-7">
                                    <p
                                        className="mb-4 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-zinc-500"
                                        style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}
                                    >
                                        Our Offices
                                    </p>

                                    <div className="space-y-3">
                                        {OFFICES.map((office) => {
                                            const FlagIcon = FLAG_MAP[office.flag] || USFlag;
                                            return (
                                                <Link
                                                    key={office.country}
                                                    href={office.href}
                                                    onClick={() => setActiveMenu(null)}
                                                    className="group flex items-center justify-between gap-4 rounded-2xl border border-white/[0.1] bg-[#000000] px-4 py-3.5 transition-colors duration-150 hover:border-[#1D4ED8]"
                                                >
                                                    <div className="flex min-w-0 items-center gap-3.5">
                                                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/[0.14] bg-[#000000]">
                                                            <FlagIcon />
                                                        </span>
                                                        <div className="min-w-0">
                                                            <div
                                                                className="text-[14px] font-semibold text-white"
                                                                style={{
                                                                    fontFamily:
                                                                        'var(--font-montserrat), sans-serif',
                                                                }}
                                                            >
                                                                {office.country}
                                                            </div>
                                                            <p className="mt-0.5 truncate text-[11.5px] text-zinc-400">
                                                                {office.details}
                                                            </p>
                                                        </div>
                                                    </div>

                                                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-white" />
                                                </Link>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>

                            {/* Bottom Footer Strip */}
                            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] bg-[#000000] px-7 py-3.5">
                                <div className="flex items-center gap-2 text-[12.5px] text-zinc-400">
                                    <AuditGridMark className="h-3.5 w-3.5 shrink-0 text-white" />
                                    <span>{AUDIT_BANNER.text}</span>
                                </div>

                                <Link
                                    href={AUDIT_BANNER.href}
                                    onClick={() => setActiveMenu(null)}
                                    className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-white transition-colors hover:text-[#1D4ED8]"
                                    style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}
                                >
                                    <span>{AUDIT_BANNER.ctaText}</span>
                                    <ArrowUpRight className="h-3.5 w-3.5 text-white" />
                                </Link>
                            </div>
                        </div>
                    )}
                </div>

                {/* Mobile Drawer — Compact Fit + 100dvh Scroll Safety */}
                {isMobileMenuOpen && (
                    <div className="mt-2.5 max-h-[calc(100dvh-92px)] overflow-y-auto overscroll-contain rounded-[22px] border border-white/[0.12] bg-[#000000] px-4 py-2.5 pb-4 lg:hidden">
                        <nav aria-label="Mobile Navigation">
                            {/* 3 Expandable AI Capability Rows */}
                            <div className="divide-y divide-white/[0.08]">
                                {SERVICE_CATEGORIES.map((category) => {
                                    const isExpanded =
                                        mobileExpandedCategory === category.key;
                                    const CategoryIcon = ICON_MAP[category.icon] || Brain;

                                    return (
                                        <div key={category.key}>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setMobileExpandedCategory((prev) =>
                                                        prev === category.key
                                                            ? null
                                                            : category.key
                                                    )
                                                }
                                                aria-expanded={isExpanded}
                                                className="group flex w-full items-center justify-between py-2.5 text-left"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <span
                                                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${isExpanded
                                                                ? 'border-[#1D4ED8] bg-[#1D4ED8]'
                                                                : 'border-white/[0.14] bg-[#000000] group-hover:border-[#1D4ED8]'
                                                            }`}
                                                    >
                                                        <CategoryIcon className="h-4 w-4 text-white" />
                                                    </span>
                                                    <div>
                                                        <div
                                                            className="text-[13.5px] font-semibold leading-tight text-white"
                                                            style={{
                                                                fontFamily:
                                                                    'var(--font-montserrat), sans-serif',
                                                            }}
                                                        >
                                                            {category.label}
                                                        </div>
                                                        <div className="mt-0.5 text-[11.5px] text-zinc-400">
                                                            {category.countLabel}
                                                        </div>
                                                    </div>
                                                </div>

                                                {isExpanded ? (
                                                    <ChevronUp className="h-4 w-4 text-white" />
                                                ) : (
                                                    <ChevronDown className="h-4 w-4 text-white" />
                                                )}
                                            </button>

                                            {isExpanded && (
                                                <div className="grid grid-cols-1 gap-2 pb-3 sm:grid-cols-2">
                                                    {category.services.map((service) => {
                                                        const ServiceIcon =
                                                            ICON_MAP[service.icon] || Brain;
                                                        return (
                                                            <Link
                                                                key={service.title}
                                                                href={service.href}
                                                                onClick={() =>
                                                                    setIsMobileMenuOpen(false)
                                                                }
                                                                className="group flex items-start gap-3 rounded-xl border border-white/[0.08] bg-[#000000] p-2.5 transition-colors hover:border-[#1D4ED8]"
                                                            >
                                                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-[#000000] transition-colors group-hover:border-[#1D4ED8] group-hover:bg-[#1D4ED8]">
                                                                    <ServiceIcon className="h-4 w-4 text-white" />
                                                                </span>
                                                                <div className="min-w-0">
                                                                    <div
                                                                        className="text-[12.5px] font-semibold text-white"
                                                                        style={{
                                                                            fontFamily:
                                                                                'var(--font-montserrat), sans-serif',
                                                                        }}
                                                                    >
                                                                        {service.title}
                                                                    </div>
                                                                    <p className="mt-0.5 text-[11px] leading-snug text-zinc-400">
                                                                        {service.description}
                                                                    </p>
                                                                </div>
                                                            </Link>
                                                        );
                                                    })}
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}

                                {/* Clean Divider Link Rows */}
                                {MOBILE_LINKS.map((item) => (
                                    <Link
                                        key={item.label}
                                        href={item.href}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="flex items-center justify-between py-2.5 text-[13.5px] font-medium text-white transition-colors hover:text-[#1D4ED8]"
                                        style={{
                                            fontFamily: 'var(--font-montserrat), sans-serif',
                                        }}
                                    >
                                        <span>{item.label}</span>
                                        <ArrowUpRight className="h-3.5 w-3.5 text-white" />
                                    </Link>
                                ))}
                            </div>

                            {/* 3-Column Office Flag Cards (USA, Dubai, Pakistan) */}
                            <div className="border-t border-white/[0.08] pt-3">
                                <div className="grid grid-cols-3 gap-2">
                                    {OFFICES.map((office) => {
                                        const FlagIcon = FLAG_MAP[office.flag] || USFlag;
                                        return (
                                            <Link
                                                key={office.country}
                                                href={office.href}
                                                onClick={() => setIsMobileMenuOpen(false)}
                                                className="flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-white/[0.12] bg-[#000000] px-2 py-2.5 text-center transition-colors hover:border-[#1D4ED8]"
                                            >
                                                <FlagIcon />
                                                <span
                                                    className="text-[12px] font-medium text-white"
                                                    style={{
                                                        fontFamily:
                                                            'var(--font-montserrat), sans-serif',
                                                    }}
                                                >
                                                    {office.shortName || office.country}
                                                </span>
                                            </Link>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Bottom Stacked Full-Width Pill Buttons */}
                            <div className="mt-3.5 flex flex-col gap-2">
                                <Link
                                    href={HEADER_ACTIONS.cta.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="group flex w-full items-center justify-center gap-2.5 rounded-full bg-[#1D4ED8] py-2 pl-5 pr-2 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#1E40AF]"
                                    style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}
                                >
                                    <span>{HEADER_ACTIONS.cta.label}</span>
                                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#1D4ED8] transition-colors group-hover:text-[#1E40AF]">
                                        <DartArrow className="h-3.5 w-3.5 translate-x-[0.5px]" />
                                    </span>
                                </Link>

                                <Link
                                    href={HEADER_ACTIONS.portal.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="flex w-full items-center justify-center gap-2 rounded-full border border-white/[0.14] bg-[#000000] px-5 py-2.5 text-[13.5px] font-medium text-white transition-colors hover:border-[#1D4ED8]"
                                    style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}
                                >
                                    <Lock className="h-3.5 w-3.5 text-white" />
                                    <span>{HEADER_ACTIONS.portal.label}</span>
                                </Link>
                            </div>
                        </nav>
                    </div>
                )}
            </div>
        </header>
    );
}