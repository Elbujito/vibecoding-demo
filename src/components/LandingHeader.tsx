import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { useState, useRef, useEffect } from 'react';

export default function LandingHeader() {
    const { data: session } = useSession();
    const [menuOpen, setMenuOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setMenuOpen(false);
            }
        }
        if (menuOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        } else {
            document.removeEventListener("mousedown", handleClickOutside);
        }
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [menuOpen]);

    // Helper to get initials from name
    function getInitials(name?: string | null) {
        if (!name) return "U";
        const parts = name.split(" ");
        if (parts.length === 1) return parts[0][0].toUpperCase();
        return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }

    return (
        <header className="container mx-auto px-6 py-8 flex items-center justify-between">
            <div className="flex items-center gap-3">
                <Link href="/" className="h-10 w-10 rounded-lg flex items-center justify-center shadow-lg relative" style={{
                    background: "linear-gradient(90deg, #6366f1 10%, #6366f1 50%, #f59e42 90%)"
                }}>
                    <span
                        className="font-bold text-xl tracking-tight drop-shadow z-10 absolute inset-0 flex items-center justify-center"
                        style={{
                            color: "#fff",
                        }}
                    >
                        SES
                    </span>
                </Link>
                {/* Hide logo text on small screens */}
                <Link
                    href="/"
                    className="text-2xl font-bold drop-shadow hidden sm:inline"
                    style={{
                        background: "linear-gradient(90deg, #6366f1 10%, #6366f1 50%, #f59e42 90%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                        textDecoration: "none"
                    }}
                >
                    SES
                </Link>
            </div>
            {/* Desktop nav */}
            <nav className="flex gap-6 items-center hidden sm:flex">
                <Link href="/pricing" className="text-gray-600 hover:text-black transition-colors text-sm">Pricing</Link>
                <Link href="/contact" className="text-gray-600 hover:text-black transition-colors text-sm">Contact</Link>
                {session && (
                    <Link
                        href="/explore"
                        className="ml-2 px-4 py-2 rounded-md bg-gradient-to-r from-indigo-500 to-orange-400 text-white font-semibold shadow hover:from-indigo-600 hover:to-orange-500 transition-colors text-sm"
                    >
                        Dashboard
                    </Link>
                )}
                {!session ? (
                    <Link
                        href="/login"
                        className="ml-4 px-4 py-2 rounded-md bg-gradient-to-r from-orange-400 to-indigo-600 text-white font-semibold shadow hover:from-orange-500 hover:to-indigo-700 transition-colors text-sm"
                    >
                        Login
                    </Link>
                ) : (
                    <div className="ml-4 relative" ref={menuRef}>
                        <button
                            onClick={() => setMenuOpen((v) => !v)}
                            className="flex items-center gap-2 focus:outline-none"
                            aria-label="User menu"
                        >
                            <div className="w-9 h-9 rounded-full bg-indigo-400 flex items-center justify-center text-white font-bold shadow text-base">
                                {getInitials(session.user?.name)}
                            </div>
                        </button>
                        {menuOpen && (
                            <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                                <div className="px-4 py-2 text-gray-700 font-semibold border-b">{session.user?.name}</div>
                                <button
                                    onClick={() => {
                                        setMenuOpen(false);
                                        signOut({ redirect: false }).then(() => {
                                            window.location.reload();
                                        });
                                    }}
                                    className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-b-lg transition-colors"
                                >
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </nav>
            {/* Mobile menu icon */}
            <button
                className="sm:hidden flex items-center justify-center p-2 rounded-md hover:bg-gray-100 transition"
                aria-label="Open menu"
                onClick={() => setMobileMenuOpen(v => !v)}
            >
                {/* Hamburger icon */}
                <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
            </button>
            {/* Mobile menu dropdown */}
            {mobileMenuOpen && (
                <div className="sm:hidden absolute top-20 left-0 w-full bg-white border-t border-gray-200 shadow-lg z-50">
                    <div className="flex flex-col px-6 py-4 gap-3">
                        <Link href="/pricing" className="text-gray-600 hover:text-black transition-colors text-base" onClick={() => setMobileMenuOpen(false)}>Pricing</Link>
                        <Link href="/contact" className="text-gray-600 hover:text-black transition-colors text-base" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
                        {session && (
                            <Link
                                href="/explore"
                                className="px-4 py-2 rounded-md bg-gradient-to-r from-indigo-500 to-orange-400 text-white font-semibold shadow hover:from-indigo-600 hover:to-orange-500 transition-colors text-base"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Dashboard
                            </Link>
                        )}
                        {!session ? (
                            <Link
                                href="/login"
                                className="px-4 py-2 rounded-md bg-gradient-to-r from-orange-400 to-indigo-600 text-white font-semibold shadow hover:from-orange-500 hover:to-indigo-700 transition-colors text-base"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Login
                            </Link>
                        ) : (
                            <button
                                onClick={() => {
                                    setMobileMenuOpen(false);
                                    signOut({ redirect: false }).then(() => {
                                        window.location.reload();
                                    });
                                }}
                                className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
                            >
                                Logout
                            </button>
                        )}
                    </div>
                </div>
            )}
        </header>
    );
}