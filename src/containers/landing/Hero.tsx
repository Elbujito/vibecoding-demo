import { useState } from "react";

interface HeroProps {
    submitted?: boolean;
    handleSubmit: (e: React.FormEvent) => void;
    setEmail?: (email: string) => void;
    email?: string;
}

export default function Hero({ email, setEmail, handleSubmit, submitted = false }: HeroProps) {

    return (
        <section className="relative flex-1 flex items-center justify-center py-16 px-4 overflow-hidden">
            {/* Animated background blobs */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <svg width="100%" height="100%" viewBox="0 0 1440 600" fill="none" className="w-full h-full">
                    <defs>
                        <radialGradient id="blob1" cx="50%" cy="50%" r="60%">
                            <stop offset="0%" stopColor="#6366f1" stopOpacity="0.18" />
                            <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
                        </radialGradient>
                        <radialGradient id="blob2" cx="50%" cy="50%" r="60%">
                            <stop offset="0%" stopColor="#f59e42" stopOpacity="0.13" />
                            <stop offset="100%" stopColor="#f59e42" stopOpacity="0" />
                        </radialGradient>
                    </defs>
                    <ellipse cx="400" cy="200" rx="340" ry="180" fill="url(#blob1)">
                        <animate attributeName="cx" values="400;500;400" dur="12s" repeatCount="indefinite" />
                        <animate attributeName="cy" values="200;250;200" dur="10s" repeatCount="indefinite" />
                    </ellipse>
                    <ellipse cx="1100" cy="400" rx="320" ry="160" fill="url(#blob2)">
                        <animate attributeName="cx" values="1100;1000;1100" dur="13s" repeatCount="indefinite" />
                        <animate attributeName="cy" values="400;350;400" dur="11s" repeatCount="indefinite" />
                    </ellipse>
                </svg>
            </div>
            <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 md:gap-20">
                {/* Left: Main pitch */}
                <div className="flex-1 flex flex-col items-start max-w-xl w-full">
                    <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6 tracking-tight text-gray-900"
                        style={{
                            lineHeight: 1.1,
                            letterSpacing: "-0.03em"
                        }}
                    >
                        SES Satellite Operations<br />
                        <span className="bg-gradient-to-r from-indigo-500 to-orange-400 bg-clip-text text-transparent">
                            App Template
                        </span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-700 font-medium mb-8">
                        A ready-to-extend scaffold for SES users to build satellite operations experiences: mission dashboards, pass planning, alerting, and integrations. <br /><br />
                        <span className="font-semibold text-indigo-600">Focus on your mission logic.</span> The template provides UI, layout, i18n, auth wiring points, and sample components to accelerate delivery.
                    </p>
                    <form
                        onSubmit={handleSubmit}
                        className="w-full flex flex-col sm:flex-row gap-3 mb-4"
                        aria-label="Start with email"
                    >
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={e => setEmail?.(e.target.value)}
                            placeholder="Your business email"
                            className="flex-1 px-4 py-2 rounded-lg bg-[#f9f9f9] border border-gray-200 shadow-inner text-base placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-300 transition"
                            disabled={submitted}
                        />
                        <button
                            type="submit"
                            className="px-5 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-orange-400 text-white font-semibold text-base shadow hover:from-indigo-600 hover:to-orange-500 transition cursor-pointer flex items-center gap-2"
                            disabled={submitted}
                        >
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                            Get Started
                        </button>
                    </form>
                    <div className="flex flex-wrap gap-4 mt-2">
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-xs font-semibold">Mission Dashboard Widgets</span>
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-orange-50 text-orange-500 text-xs font-semibold">Pass Planning Hooks</span>
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 text-blue-500 text-xs font-semibold">Alerting & Telemetry UI</span>
                    </div>
                </div>
                {/* Right: Animated SVG Dashboard */}
                <div className="flex-1 flex items-center justify-center w-full">
                    <div className="w-full max-w-sm flex items-center justify-center">
                        <svg
                            width="320"
                            height="240"
                            viewBox="0 0 320 240"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="drop-shadow-lg"
                        >
                            {/* Dashboard background */}
                            <rect x="10" y="20" width="300" height="200" rx="20" fill="#fff" stroke="#e5e7eb" strokeWidth="2" />
                            {/* Top bar */}
                            <rect x="25" y="35" width="270" height="24" rx="8" fill="#f3f4f6" />
                            {/* Animated chart bars */}
                            <g>
                                <rect x="50" y="120" width="24" height="60">
                                    <animate attributeName="height" values="60;30;60" dur="2s" repeatCount="indefinite" />
                                    <animate attributeName="y" values="120;150;120" dur="2s" repeatCount="indefinite" />
                                    <animate attributeName="fill" values="#6366f1;#818cf8;#6366f1" dur="2s" repeatCount="indefinite" />
                                </rect>
                                <rect x="90" y="100" width="24" height="80" fill="#818cf8">
                                    <animate attributeName="height" values="80;50;80" dur="2s" repeatCount="indefinite" />
                                    <animate attributeName="y" values="100;130;100" dur="2s" repeatCount="indefinite" />
                                    <animate attributeName="fill" values="#818cf8;#6366f1;#818cf8" dur="2s" repeatCount="indefinite" />
                                </rect>
                                <rect x="130" y="140" width="24" height="40" fill="#6366f1">
                                    <animate attributeName="height" values="40;70;40" dur="2s" repeatCount="indefinite" />
                                    <animate attributeName="y" values="140;110;140" dur="2s" repeatCount="indefinite" />
                                    <animate attributeName="fill" values="#6366f1;#818cf8;#6366f1" dur="2s" repeatCount="indefinite" />
                                </rect>
                                <rect x="170" y="110" width="24" height="70" fill="#818cf8">
                                    <animate attributeName="height" values="70;40;70" dur="2s" repeatCount="indefinite" />
                                    <animate attributeName="y" values="110;140;110" dur="2s" repeatCount="indefinite" />
                                    <animate attributeName="fill" values="#818cf8;#6366f1;#818cf8" dur="2s" repeatCount="indefinite" />
                                </rect>
                                <rect x="210" y="130" width="24" height="50" fill="#6366f1">
                                    <animate attributeName="height" values="50;80;50" dur="2s" repeatCount="indefinite" />
                                    <animate attributeName="y" values="130;100;130" dur="2s" repeatCount="indefinite" />
                                    <animate attributeName="fill" values="#6366f1;#818cf8;#6366f1" dur="2s" repeatCount="indefinite" />
                                </rect>
                            </g>
                            {/* Pie chart */}
                            <g>
                                <circle cx="260" cy="70" r="22" fill="#f3f4f6" />
                                <path d="M260 70 L260 48 A22 22 0 0 1 282 70 Z" fill="#6366f1">
                                    <animateTransform attributeName="transform" type="rotate" from="0 260 70" to="360 260 70" dur="3s" repeatCount="indefinite" />
                                </path>
                                <path d="M260 70 L282 70 A22 22 0 0 1 260 92 Z" fill="#818cf8">
                                    <animateTransform attributeName="transform" type="rotate" from="0 260 70" to="-360 260 70" dur="3s" repeatCount="indefinite" />
                                </path>
                            </g>
                            {/* Dashboard lines */}
                            <rect x="40" y="60" width="60" height="8" rx="4" fill="#e0e7ff">
                                <animate attributeName="width" values="60;90;60" dur="2s" repeatCount="indefinite" />
                            </rect>
                            <rect x="40" y="75" width="40" height="8" rx="4" fill="#c7d2fe">
                                <animate attributeName="width" values="40;60;40" dur="2s" repeatCount="indefinite" />
                            </rect>
                            {/* Dots */}
                            <circle cx="30" cy="32" r="3" fill="#6366f1" />
                            <circle cx="42" cy="32" r="3" fill="#818cf8" />
                            <circle cx="54" cy="32" r="3" fill="#f59e42" />
                        </svg>
                    </div>
                </div>
            </div>
        </section>
    );
}