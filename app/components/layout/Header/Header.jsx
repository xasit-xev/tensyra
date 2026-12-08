import Link from "next/link";

export default function Header() {
    return (
        <header className="font-body w-full px-4 py-4">
            <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-black/5 bg-gradient-to-r from-white via-[#FFF2EA] to-[#FFEFE6] p-2 pl-5 shadow-md">

                <Link href="/" className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-orange-500/40 bg-[#0A0D18]">

                    </div>
                    <span className="font-heading uppercase text-lg font-bold tracking-widest text-[#0A0D18]">
                        tensyra
                    </span>
                </Link>

                <nav className="hidden md:flex items-center gap-6 rounded-full border border-black/5 bg-white/50 px-6 py-2.5 text-sm text-gray-600">
                    <Link href="/services" className="flex items-center gap-1 hover:text-black">
                        Services <span className="text-xs">⌄</span>
                    </Link>
                    <Link href="/work" className="hover:text-black">
                        Work
                    </Link>
                    <Link href="/industries" className="hover:text-black">
                        Industries
                    </Link>
                    <Link href="/company" className="flex items-center gap-1 hover:text-black">
                        Company <span className="text-xs">⌄</span>
                    </Link>
                    <Link href="/insights" className="hover:text-black">
                        Insights
                    </Link>
                </nav>

                <div className="flex items-center gap-2.5">
                    <Link href="/login" aria-label="Login" className="flex h-11 w-11 items-center justify-center rounded-full border border-black/5 bg-white/60 text-gray-700 hover:bg-white">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-4 w-4">
                            <rect x="4" y="11" width="16" height="10" rx="2.5" />
                            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                        </svg>
                    </Link>

                    <Link href="/audit" className="font-heading flex items-center gap-3 rounded-full bg-gradient-to-r from-[#FF6E30] to-[#FA4E14] py-1.5 pl-5 pr-1.5 text-sm font-medium text-white shadow-sm hover:opacity-95">
                        <span>Get a Free Audit</span>
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#FA4E14]">

                        </span>
                    </Link>
                </div>

            </div>
        </header>
    );
}