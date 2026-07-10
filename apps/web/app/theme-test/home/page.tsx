"use client";

import React, { useState, useEffect } from 'react';


export default function LandingPage({
    onNavigateToAuth,
    // isDark,
    // onToggleTheme
}: {
    onNavigateToAuth: () => void;
    // isDark: boolean;
    // onToggleTheme: () => void;
}) {
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        const root = window.document.documentElement;
        if (isDark) {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
    }, [isDark]);

    return (
        <div className="min-h-screen w-full bg-chai-canvas text-chai-primary transition-colors duration-300 relative overflow-x-hidden flex flex-col justify-between">

            {/* Dynamic Background Geometry Grid */}
            <div className="absolute inset-0 pointer-events-none pattern-bg-grid z-0" />

            {/* 1. Navigation Header */}
            <nav className="w-full max-w-7xl mx-auto px-6 h-20 flex items-center justify-between relative z-10 select-none">
                <div className="flex items-center gap-2">
                    <span className="text-xl">☕</span>
                    <span className="font-bold text-sm tracking-tight font-sans">ChaiForms</span>
                </div>

                <div className="flex items-center gap-4">
                    <button
                        type="button"
                        onClick={() => setIsDark(!isDark)}
                        className="p-2 text-xs font-medium text-chai-secondary hover:text-chai-primary transition-colors cursor-pointer"
                    >
                        {isDark ? '☀️ Light' : '🌙 Roasted'}
                    </button>
                    <button
                        type="button"
                        onClick={onNavigateToAuth}
                        className="text-xs font-semibold px-4 py-2 bg-chai-surface border border-chai-border text-chai-primary hover:bg-chai-input rounded-xl shadow-porcelain-sm transition-all cursor-pointer"
                    >
                        Enter Platform
                    </button>
                </div>
            </nav>

            {/* 2. Hero Interactive Canvas Area */}
            <main className="w-full max-w-7xl mx-auto px-6 pt-12 pb-24 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center flex-grow">

                {/* Left Side: Brand Value Text Proposition */}
                <section className="lg:col-span-6 space-y-6 text-left lg:pr-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-chai-amber-tint/40 border border-chai-amber/20 rounded-full">
                        <span className="w-1.5 h-1.5 rounded-full bg-chai-amber" />
                        <span className="text-[10px] font-mono tracking-widest uppercase font-bold text-chai-amber">Tailwind v4 Engine Active</span>
                    </div>

                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-chai-primary font-sans">
                        Forms engineered for absolute <span className="text-chai-amber">clarity</span>.
                    </h1>

                    <p className="text-sm sm:text-base text-chai-secondary max-w-xl leading-relaxed">
                        Stop building heavy, fragmented questionnaires. ChaiForms couples a modern, minimalist creator dashboard with a high-performance database schema to ingest responses instantly.
                    </p>

                    <div className="pt-4 flex flex-wrap items-center gap-3">
                        <button
                            type="button"
                            onClick={onNavigateToAuth}
                            className="px-6 py-3 text-xs font-bold bg-chai-amber hover:bg-chai-amber-hover text-white rounded-xl shadow-porcelain-md transition-all cursor-pointer"
                        >
                            Build Fluid Schema
                        </button>
                        <a
                            href="#features"
                            className="px-6 py-3 text-xs font-bold border border-chai-border bg-chai-surface text-chai-secondary hover:text-chai-primary rounded-xl hover:bg-chai-input transition-all text-center"
                        >
                            Explore Architecture
                        </a>
                    </div>
                </section>

                {/* Right Side: Asymmetrical Interactive Component Mock-up */}
                <section className="lg:col-span-6 relative flex justify-center lg:justify-end">
                    <div className="w-full max-w-md bg-chai-surface border border-chai-border shadow-porcelain-lg rounded-2xl p-8 text-left space-y-6 transform lg:rotate-1 hover:rotate-0 transition-transform duration-500">

                        <div className="flex items-center justify-between border-b pb-4 border-chai-border">
                            <div className="space-y-0.5">
                                <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-chai-amber">LIVE PREVIEW SIMULATION</span>
                                <h3 className="text-base font-bold tracking-tight">Onboarding Discovery Loop</h3>
                            </div>
                            <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-sm" />
                        </div>

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-xs font-semibold text-chai-secondary block">01. What is your primary system technology?</label>
                                <div className="space-y-1.5">
                                    {['Next.js Architecture Stack', 'Remix Edge Deployment Framework'].map((item, idx) => (
                                        <div
                                            key={idx}
                                            className={`p-3 text-xs font-medium border rounded-xl flex items-center gap-3 transition-colors
                        ${idx === 0 ? 'border-chai-amber bg-chai-amber-tint/10 text-chai-primary' : 'border-chai-border bg-chai-input/40 text-chai-secondary'}`}
                                        >
                                            <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold font-mono border
                        ${idx === 0 ? 'bg-chai-amber text-white border-transparent' : 'bg-chai-surface text-chai-muted border-chai-border'}`}>
                                                {String.fromCharCode(65 + idx)}
                                            </span>
                                            <span>{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-2 pt-2">
                                <label className="text-xs font-semibold text-chai-secondary block">02. Rate integration ease-of-use</label>
                                <div className="flex gap-1.5">
                                    {[1, 2, 3, 4, 5].map((n) => (
                                        <div
                                            key={n}
                                            className={`w-9 h-9 border rounded-lg flex items-center justify-center font-mono text-xs font-bold transition-all
                        ${n <= 4 ? 'border-chai-amber text-chai-amber bg-chai-amber-tint/5' : 'border-chai-border text-chai-muted bg-chai-input/30'}`}
                                        >
                                            {n}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="pt-2 flex justify-between items-center text-[10px] text-chai-muted font-mono font-semibold">
                            <span>Pressing Enter ↵ works natively</span>
                            <span className="text-chai-amber">Progress 66%</span>
                        </div>

                    </div>
                </section>
            </main>

            {/* 3. Feature Deep-Dive Bento Grid Section */}
            <section id="features" className="w-full bg-chai-surface border-t border-chai-border py-20 relative z-10 select-none">
                <div className="max-w-7xl mx-auto px-6 space-y-12">

                    <div className="max-w-xl text-left space-y-2">
                        <span className="text-xs font-bold font-mono uppercase tracking-widest text-chai-amber">Designed for Integrity</span>
                        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Technical standards, out of the box.</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                        {[
                            { icon: '💎', title: 'Porcelain Minimalist UI', desc: 'A clean, distraction-free design built to maximize user completion rates and prevent form fatigue.' },
                            { icon: '⚙️', title: 'Dynamic Field Engine', desc: 'Add text inputs, selective choices, rating scales, and dates on the fly with reliable schema rules.' },
                            { icon: '📊', title: 'Integrated Analytics', desc: 'Track precise metrics, drop-off performance indicators, and payload responses cleanly inside your workspace.' }
                        ].map((feat, fIdx) => (
                            <div key={fIdx} className="p-6 border border-chai-border bg-chai-canvas/30 rounded-2xl space-y-3 shadow-porcelain-sm hover:border-chai-border-active transition-all">
                                <div className="text-xl bg-chai-surface w-10 h-10 border border-chai-border rounded-xl flex items-center justify-center shadow-porcelain-sm">{feat.icon}</div>
                                <h3 className="text-sm font-bold tracking-tight text-chai-primary pt-1">{feat.title}</h3>
                                <p className="text-xs text-chai-secondary leading-relaxed">{feat.desc}</p>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

        </div>
    );
}