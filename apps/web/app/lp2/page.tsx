"use client";

import React, { useState } from 'react';

// Design specification tokens directly mapped from the mockup layout
const tokens = {
    bgCanvas: "bg-[#F9F6F0]",
    bgSurface: "bg-[#FFFFFF]",
    bgInput: "bg-[#F3EFE9]/60",
    bgSubtle: "bg-[#F0EAE1]",
    bgDarkPanel: "bg-[#2F3A3F]", // Premium dark slate/sage from the mockup bottom banner
    textPrimary: "text-[#2B2724]",
    textSecondary: "text-[#706961]",
    textMuted: "text-[#A39B92]",
    borderSubtle: "border-[#EFEAE2]",
    borderInteractive: "border-[#E5DEC9] focus-within:border-[#A76D5B]",
    accentClay: "bg-[#A76D5B] hover:bg-[#915B4C] text-white",
    accentSage: "bg-[#C4D1C5]", // Soft cardamom sage used for unselected card states
    gridOverlay: "rgba(167, 109, 91, 0.02)"
};

export default function ChaiFormsLanding() {
    const [activeOption, setActiveOption] = useState<string | null>(null);

    return (
        <div className={`min-h-screen relative font-sans antialiased ${tokens.bgCanvas} ${tokens.textPrimary}`}>

            {/* 1. Background Grid Overlay */}
            <div
                className="absolute inset-0 pointer-events-none z-0"
                style={{
                    backgroundImage: `linear-gradient(${tokens.gridOverlay} 1px, transparent 1px), linear-gradient(90deg, ${tokens.gridOverlay} 1px, transparent 1px)`,
                    backgroundSize: '56px 56px',
                }}
            />

            {/* 2. Top Navigation Bar */}
            <nav className={`fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-md bg-[#FFFFFF]/70 ${tokens.borderSubtle}`}>
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-8">
                        <a href="#" className="flex items-center gap-2 font-semibold text-base tracking-tight">
                            <span className="text-base">☕</span> ChaiForms
                        </a>
                        <div className={`hidden md:flex items-center gap-6 text-xs font-medium ${tokens.textSecondary}`}>
                            <div className="flex items-center gap-1 cursor-pointer hover:text-[#2B2724]">Product <span>Selection</span></div>
                            <div className="flex items-center gap-1 cursor-pointer hover:text-[#2B2724]">Solutions <span>Selection</span></div>
                            <a href="#" className="hover:text-[#2B2724] transition-colors">Chai SDK</a>
                            <a href="#" className="hover:text-[#2B2724] transition-colors">Docs (Scalar)</a>
                            <a href="#" className="hover:text-[#2B2724] transition-colors">Pricing</a>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 text-xs font-medium">
                        <a href="#" className={`hover:text-[#2B2724] ${tokens.textSecondary}`}>Sign In</a>
                        <a href="#" className={`bg-[#A76D5B]/90 hover:bg-[#915B4C] text-white py-2 px-3.5 rounded-lg shadow-sm transition-colors`}>
                            Get Started Free
                        </a>
                    </div>
                </div>
            </nav>

            {/* 3. Hero Section (Pure Showcase Matrix) */}
            <header className="relative z-10 pt-36 pb-16 px-6 max-w-5xl mx-auto text-center flex flex-col items-center">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#2B2724] leading-[1.2] max-w-3xl">
                    Capture. Engage. Convert. <br />
                    Build Forms that actually hold attention.
                </h1>
                <p className={`mt-4 text-sm sm:text-base max-w-xl ${tokens.textSecondary}`}>
                    Simple, mesmerizing multi-step forms that drive 43% higher completion rates.
                </p>
            </header>

            {/* 4. The Functional Live Form App Preview Card */}
            <section className="relative z-10 px-6 max-w-4xl mx-auto pb-24">
                <div className={`bg-white rounded-2xl border shadow-xl p-8 md:p-12 text-center flex flex-col items-center ${tokens.borderSubtle}`}>

                    {/* Mock Tenant Branding */}
                    <div className="flex items-center gap-2 mb-4">
                        <div className="w-5 h-5 rounded-md bg-[#2F3A3F] flex items-center justify-center text-[10px] text-white font-bold">Q</div>
                        <span className="text-xs font-semibold text-[#504A45] tracking-tight">Quantum Tech Inc.</span>
                    </div>

                    <p className={`text-xs font-medium mb-6 ${tokens.textSecondary}`}>Step 2: Tell us about your primary challenge.</p>

                    {/* Interactive Form Selection Layout */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 w-full max-w-3xl mb-8">
                        {[
                            { id: 'friction', text: "What is your team's single biggest workflow friction point right now?" },
                            { id: 'onboarding', text: "Complex onboarding" },
                            { id: 'analytics', text: "Scaling analytics" }
                        ].map((option) => (
                            <button
                                key={option.id}
                                type="button"
                                onClick={() => setActiveOption(option.id)}
                                className={`p-5 text-xs font-medium rounded-xl text-left border transition-all flex flex-col justify-between min-h-[100px] leading-relaxed
                  ${activeOption === option.id
                                        ? 'border-[#A76D5B] bg-[#F9F6F0] ring-1 ring-[#A76D5B]'
                                        : 'border-[#D9E2DA] bg-[#E3ECE4]/40 hover:bg-[#E3ECE4]/80 text-[#3B433C]'
                                    }`}
                            >
                                <span>{option.text}</span>
                            </button>
                        ))}
                    </div>

                    {/* Bottom Interactive Trigger Area */}
                    <div className="w-full max-w-3xl flex items-center justify-between border-t pt-6 border-[#EFEAE2]">
                        <div className="w-24 h-4 bg-[#D9E2DA]/50 rounded-md"></div>
                        <button
                            type="button"
                            className={`text-xs font-medium py-2.5 px-5 rounded-lg flex items-center gap-1 transition-transform active:scale-95 ${tokens.accentClay}`}
                        >
                            Next Question <span>→</span>
                        </button>
                    </div>

                </div>
            </section>

            {/* 5. Deep Strategic Developer Breakout Section (SDK / API Control Layer) */}
            <section className="relative z-10 px-6 max-w-7xl mx-auto pb-20">
                <div className={`${tokens.bgDarkPanel} rounded-2xl p-8 md:p-12 text-white grid grid-cols-1 lg:grid-cols-12 gap-12 items-center shadow-lg overflow-hidden`}>

                    {/* Copy Framework */}
                    <div className="lg:col-span-4 space-y-4">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#C4D1C5]">Chai SDK</span>
                        <h2 className="text-2xl md:text-3xl font-bold tracking-tight leading-tight text-[#FAF8F5]">
                            Full SDK Control. <br />Total Freedom.
                        </h2>
                        <p className="text-xs text-[#C4D1C5]/80 leading-relaxed">
                            Embed natively in React/Next.js, or use our Scalar API for programmatic control. Your data, your rules.
                        </p>
                    </div>

                    {/* Dual Engine Display Stack */}
                    <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-12 gap-4 relative">

                        {/* Left Engine Element: Code-first initialization */}
                        <div className="md:col-span-7 bg-[#1E2326] border border-[#404B50] rounded-xl p-5 font-mono text-[11px] text-slate-300 overflow-x-auto shadow-md">
                            <div className="flex items-center gap-1.5 mb-4 text-slate-500 text-[10px]">
                                <span className="w-2 h-2 rounded-full bg-slate-600"></span>
                                <span>chai-config.ts</span>
                            </div>
                            <pre className="leading-relaxed text-slate-200">
                                {`import { chai } from '@chaiforms/sdk';
import { z } from 'zod';

const schema = z.object({
  email: z.string().email(),
  phone: z.string().min(10)
});

tRPC.mutation('createSubmission', {
  schema,
  resolve: async ({ input }) => { ... }
});`}
                            </pre>
                        </div>

                        {/* Right Engine Element: Scalar Interactive Window */}
                        <div className="md:col-span-5 bg-[#181C1E] border border-[#384347] rounded-xl p-4 font-mono text-[11px] text-slate-300 flex flex-col justify-between shadow-2xl md:absolute md:right-[-10px] md:top-[40px] md:w-[105%] lg:w-[100%]">
                            <div>
                                <div className="flex items-center justify-between border-b border-[#2D363A] pb-2 mb-3 text-[10px] text-slate-500">
                                    <span>Scalar API</span>
                                    <span className="text-emerald-400 font-bold">GET</span>
                                </div>
                                <div className="text-[10px] text-slate-400 bg-[#20272A] p-1.5 rounded mb-3 border border-[#2D363A]">
                                    /api/v1/forms/:id/submissions
                                </div>
                                <div className="text-[9px] text-slate-500 mb-1">Response Payload</div>
                                <pre className="text-amber-100/80 text-[10px] leading-tight">
                                    {`{
  "notes": "saas",
  "email": "z.string().email()",
  "phone": "z.string().min(10)"
}`}
                                </pre>
                            </div>
                        </div>

                    </div>

                </div>
            </section>

            {/* 6. Base Layout System Footer */}
            <footer className={`relative z-10 border-t py-8 text-[11px] ${tokens.borderSubtle} ${tokens.textSecondary}`}>
                <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div className="flex gap-4">
                        <a href="#" className="hover:underline">Terms</a>
                        <a href="#" className="hover:underline">Privacy</a>
                        <a href="#" className="hover:underline">GitHub</a>
                        <a href="#" className="hover:underline">Docs</a>
                    </div>
                    <div className="flex items-center gap-1">
                        <span>🌐</span>
                        <select className="bg-transparent font-medium text-[#2B2724] outline-none cursor-pointer">
                            <option>English</option>
                        </select>
                    </div>
                </div>
            </footer>

        </div>
    );
}