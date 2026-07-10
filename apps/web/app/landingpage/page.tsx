"use client";

import React, { useState } from 'react';

// Design specification tokens mapped directly to inline Tailwind styles
const tokens = {
    bgCanvas: "bg-[#F9F6F0]",
    bgSurface: "bg-[#FFFFFF]",
    bgInput: "bg-[#F3EFE9]/60",
    bgSubtle: "bg-[#F0EAE1]",
    textPrimary: "text-[#2B2724]",
    textSecondary: "text-[#706961]",
    textMuted: "text-[#A39B92]",
    borderSubtle: "border-[#EFEAE2]",
    borderInteractive: "border-[#E5DEC9] focus-within:border-[#A76D5B]",
    accentClay: "bg-[#A76D5B] hover:bg-[#915B4C] text-white",
    accentFocus: "focus:ring-4 focus:ring-[#A76D5B]/10",
    gridOverlay: "rgba(167, 109, 91, 0.025)"
};

export default function LandingPage() {
    const [demoStep, setDemoStep] = useState(1);
    const [emailInput, setEmailInput] = useState('');

    const handleStart = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Initiating workspace creation for:", emailInput);
        // Future router redirect to /auth or /signup
    };

    return (
        <div className={`min-h-screen relative font-sans antialiased selection:bg-[#EBDCD7] selection:text-[#2B2724] ${tokens.bgCanvas} ${tokens.textPrimary}`}>

            {/* Absolute Geometric Background Matrix */}
            <div
                className="absolute inset-0 pointer-events-none z-0"
                style={{
                    backgroundImage: `linear-gradient(${tokens.gridOverlay} 1px, transparent 1px), linear-gradient(90deg, ${tokens.gridOverlay} 1px, transparent 1px)`,
                    backgroundSize: '48px 48px',
                }}
            />

            {/* 1. Global Navigation Bar */}
            <nav className={`fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-md bg-[#FFFFFF]/70 ${tokens.borderSubtle}`}>
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-8">
                        <a href="#" className="flex items-center gap-2 font-semibold text-lg tracking-tight">
                            <span className="text-base">☕</span> ChaiForms
                        </a>
                        <div className={`hidden md:flex items-center gap-6 text-sm font-medium ${tokens.textSecondary}`}>
                            <a href="#features" className="hover:text-[#2B2724] transition-colors">Features</a>
                            <a href="#architecture" className="hover:text-[#2B2724] transition-colors">Architecture</a>
                            <a href="#" className="hover:text-[#2B2724] transition-colors">Docs (Scalar)</a>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <a href="#" className={`text-sm font-medium hover:text-[#2B2724] ${tokens.textSecondary}`}>Sign In</a>
                        <a href="#" className={`text-xs font-medium py-2 px-3.5 rounded-lg border border-[#E5DEC9] hover:bg-[#F3EFE9]/40 transition-colors`}>
                            Get Started
                        </a>
                    </div>
                </div>
            </nav>

            {/* 2. Hero Section */}
            <section className="relative z-10 pt-32 pb-20 px-6 max-w-7xl mx-auto text-center flex flex-col items-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-[#A76D5B]/10 text-[#A76D5B] mb-6 border border-[#A76D5B]/20">
                    ✨ Typeform-Style UX Built for the Monorepo Stack
                </div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] max-w-4xl text-balance">
                    Fluid form execution. <br />
                    <span className="text-[#A76D5B]">Production-grade speed.</span>
                </h1>
                <p className={`mt-6 text-base sm:text-lg max-w-2xl text-balance leading-relaxed ${tokens.textSecondary}`}>
                    Build highly responsive collection workflows in minutes. Backed natively by tRPC type-safety, rock-solid Zod schema validation, and instant response ingestion tracking.
                </p>

                {/* Action Form Vector */}
                <form onSubmit={handleStart} className="mt-10 w-full max-w-md flex flex-col sm:flex-row gap-2">
                    <div className={`flex-grow flex items-center rounded-xl border p-1 bg-white shadow-sm transition-all ${tokens.borderInteractive}`}>
                        <input
                            type="email"
                            required
                            placeholder="Enter your creator email..."
                            value={emailInput}
                            onChange={(e) => setEmailInput(e.target.value)}
                            className="w-full bg-transparent px-3 py-2 text-sm outline-none placeholder:text-[#A39B92]"
                        />
                    </div>
                    <button
                        type="submit"
                        className={`font-medium text-sm py-3 px-5 rounded-xl whitespace-nowrap transition-colors shadow-sm ${tokens.accentClay} ${tokens.accentFocus}`}
                    >
                        Create Free Form →
                    </button>
                </form>
            </section>

            {/* 3. Splitted Interactive Preview Engine (Show, Don't Tell) */}
            <section className="relative z-10 px-6 max-w-7xl mx-auto pb-24">
                <div className={`grid grid-cols-1 lg:grid-cols-12 rounded-2xl border shadow-xl overflow-hidden bg-white/90 backdrop-blur-sm ${tokens.borderSubtle}`}>

                    {/* Left Block: The Schema Definition Spec */}
                    <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r p-6 sm:p-8 flex flex-col justify-between font-mono bg-[#FAFAFA] text-xs">
                        <div>
                            <div className="flex items-center gap-1.5 mb-4 text-[#A39B92]">
                                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/30 border border-amber-500"></span>
                                <span>formSchema.ts</span>
                            </div>
                            <pre className="text-emerald-800 leading-relaxed overflow-x-auto">
                                {`import { z } from 'zod';

export const formSchema = z.object({
  respondentEmail: z.string().email(),
  phoneNumber: z.string().min(10),
  feedback: z.string().max(500),
  logicBranch: z.enum(['SaaS', 'Agency']),
});`}
                            </pre>
                        </div>
                        <div className={`pt-6 mt-6 border-t font-sans text-xs ${tokens.textSecondary}`}>
                            ⚡ <strong>Zero-Login Submissions:</strong> Zod layers automatically reject faulty payloads instantly on edge entry points.
                        </div>
                    </div>

                    {/* Right Block: The Fluid Interactive Form UI */}
                    <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center min-h-[380px]">
                        <div className="max-w-md w-full mx-auto">
                            <span className="text-xs font-bold uppercase tracking-wider text-[#A76D5B]">Live UI Preview</span>

                            {demoStep === 1 && (
                                <div className="mt-4 space-y-4 animate-fadeIn">
                                    <h3 className="text-xl font-semibold">1. To begin, what is your primary business model?</h3>
                                    <div className="grid grid-cols-1 gap-2">
                                        {['SaaS Platform', 'Digital Design Agency'].map((opt, i) => (
                                            <button
                                                key={opt}
                                                type="button"
                                                onClick={() => setDemoStep(2)}
                                                className="w-full text-left p-4 rounded-xl border border-[#E5DEC9] bg-[#F3EFE9]/30 hover:bg-[#F3EFE9]/80 transition-all font-medium text-sm flex justify-between items-center group"
                                            >
                                                <span>{opt}</span>
                                                <span className="text-xs opacity-0 group-hover:opacity-100 text-[#A76D5B] transition-opacity">Press Enter ↵</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {demoStep === 2 && (
                                <div className="mt-4 space-y-4 animate-fadeIn">
                                    <h3 className="text-xl font-semibold">2. Excellent. Where should we deliver your incoming responses?</h3>
                                    <div className="flex flex-col gap-1.5">
                                        <input
                                            type="email"
                                            disabled
                                            placeholder="name@company.com"
                                            className="w-full px-4 py-3 rounded-xl border border-[#A76D5B] bg-white text-sm outline-none"
                                        />
                                    </div>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => setDemoStep(2)}
                                            className={`text-xs font-medium py-2.5 px-4 rounded-lg ${tokens.accentClay}`}
                                        >
                                            Submit Response
                                        </button>
                                        <button
                                            onClick={() => setDemoStep(1)}
                                            className="text-xs font-medium py-2.5 px-3 rounded-lg hover:bg-[#F3EFE9]/50 transition-colors"
                                        >
                                            ← Back
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                </div>
            </section>

            {/* 4. Advanced Features Matrix */}
            <section id="features" className={`relative z-10 border-t py-24 bg-white/40 ${tokens.borderSubtle}`}>
                <div className="max-w-7xl mx-auto px-6">
                    <div className="max-w-2xl">
                        <h2 className="text-3xl font-bold tracking-tight">Designed for systems that cannot afford missing payloads.</h2>
                        <p className={`mt-3 text-sm ${tokens.textSecondary}`}>
                            ChaiForms replaces custom UI configuration loops with strict data primitives. Everything stays controlled inside your monorepo parameters.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                        <div className="flex flex-col gap-3">
                            <div className="w-8 h-8 rounded-lg bg-[#EBDCD7] text-[#A76D5B] flex items-center justify-center font-bold text-sm">🔀</div>
                            <h3 className="font-semibold text-base">Dynamic Flow Architectures</h3>
                            <p className={`text-xs leading-relaxed ${tokens.textSecondary}`}>
                                Transition forms fluidly across <strong>Draft</strong>, <strong>Published</strong>, <strong>Unlisted</strong>, and <strong>Archived</strong> states with instantaneous data routing transitions.
                            </p>
                        </div>
                        <div className="flex flex-col gap-3">
                            <div className="w-8 h-8 rounded-lg bg-[#EBDCD7] text-[#A76D5B] flex items-center justify-center font-bold text-sm">🔒</div>
                            <h3 className="font-semibold text-base">Protected Ingestion Pipelines</h3>
                            <p className={`text-xs leading-relaxed ${tokens.textSecondary}`}>
                                Enforce explicit email and phone validations contextually over the API edge, eliminating bots without throwing aggressive CAPTCHAs at clean leads.
                            </p>
                        </div>
                        <div className="flex flex-col gap-3">
                            <div className="w-8 h-8 rounded-lg bg-[#EBDCD7] text-[#A76D5B] flex items-center justify-center font-bold text-sm">📊</div>
                            <h3 className="font-semibold text-base">Clean In-Dashboard Analytics</h3>
                            <p className={`text-xs leading-relaxed ${tokens.textSecondary}`}>
                                Monitor user interaction dropping coordinates, dynamic submission velocities, and absolute completion performance ratios across structured real-time panels.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. Developer-First breakout section (Scalar Documentation Theme) */}
            <section id="architecture" className="relative z-10 bg-[#2B2724] text-[#F9F6F0] py-20 px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    <div className="lg:col-span-5 space-y-4">
                        <div className="text-xs font-bold uppercase tracking-widest text-[#A76D5B]">Scalar Native</div>
                        <h2 className="text-3xl font-bold tracking-tight text-white">Type-safe endpoints standard on every deployment.</h2>
                        <p className="text-xs text-[#A39B92] leading-relaxed">
                            Because ChaiForms maps data structures entirely over Drizzle ORM schemas, fetching programmatic logs or routing specific hooks down your secondary pipelines is as clean as a direct type import.
                        </p>
                    </div>
                    <div className="lg:col-span-7 bg-[#1E1B18] border border-[#3E3834] rounded-xl p-5 font-mono text-xs text-amber-100/90 shadow-2xl">
                        <div className="flex items-center justify-between border-b border-[#3E3834] pb-3 mb-3 text-[#A39B92]">
                            <span>GET /api/v1/forms/:formId/submissions</span>
                            <span className="text-emerald-400 font-bold">200 OK</span>
                        </div>
                        <pre className="overflow-x-auto leading-relaxed">
                            {`{
  "status": "success",
  "data": {
    "formId": "form_ch_9281x",
    "totalSubmissions": 1420,
    "schemaVersion": "2026-05-21",
    "responses": [
      { "id": "res_1", "email": "user@stack.io", "verified": true }
    ]
  }
}`}
                        </pre>
                    </div>
                </div>
            </section>

            {/* 6. Simple Minimalist Conversion Footer */}
            <footer className={`relative z-10 border-t py-12 text-xs ${tokens.borderSubtle} ${tokens.textSecondary}`}>
                <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-6">
                    <div>
                        <p className="font-medium text-[#2B2724]">© 2026 ChaiForms SaaS Inc.</p>
                        <p className="mt-1 text-[#A39B92]">Engineered with Turborepo, tRPC, and Drizzle.</p>
                    </div>
                    <div className="flex gap-6">
                        <a href="#" className="hover:underline">Terms</a>
                        <a href="#" className="hover:underline">Privacy</a>
                        <a href="#" className="hover:underline">GitHub</a>
                        <a href="#" className="hover:underline">Status Engine</a>
                    </div>
                </div>
            </footer>

        </div>
    );
}