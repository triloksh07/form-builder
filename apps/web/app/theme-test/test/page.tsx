"use client";

import React, { useState, useEffect } from 'react';

export default function ThemeVerification() {
    const [isDark, setIsDark] = useState(false);

    // Sync state cleanly with the element layout node wrapper context
    useEffect(() => {
        const root = window.document.documentElement;
        if (isDark) {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
    }, [isDark]);

    return (
        <div className="min-h-screen w-screen bg-chai-canvas text-chai-primary transition-colors duration-200 relative overflow-hidden flex flex-col items-center justify-center p-6">

            {/* Visual background grid geometry underlay */}
            <div className="absolute inset-0 pointer-events-none pattern-bg-grid" />

            <div className="bg-chai-surface border border-chai-border shadow-porcelain-md rounded-2xl p-8 max-w-md w-full text-center space-y-5 relative z-10">
                <div className="space-y-1">
                    <h2 className="text-xl font-bold tracking-tight">Tailwind v4 Token Engine</h2>
                    <p className="text-xs text-chai-secondary">Centralized configurations running via native `@theme` directives.</p>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
                    <div className="p-3.5 bg-chai-input border border-chai-border rounded-xl text-chai-secondary">
                        Passive Surface
                    </div>
                    <div className="p-3.5 bg-chai-subtle border border-chai-borderActive rounded-xl text-chai-primary">
                        Subtle Offset
                    </div>
                </div>

                <div className="p-4 bg-chai-amber-tint/30 border border-chai-amber/20 rounded-xl text-left">
                    <span className="text-xs font-bold text-chai-amber block">Core Brand Element</span>
                    <span className="text-[11px] text-chai-secondary block mt-0.5">This adaptive container tints itself perfectly across theme states.</span>
                </div>

                <div className="pt-2 flex gap-3">
                    <button
                        type="button"
                        onClick={() => setIsDark(!isDark)}
                        className="flex-1 py-2.5 px-4 text-xs font-bold border border-chai-border rounded-xl bg-chai-surface hover:bg-chai-input text-chai-primary transition-colors cursor-pointer"
                    >
                        {isDark ? '☀️ View Light' : '🌙 View Dark'}
                    </button>
                    <button
                        type="button"
                        className="flex-1 py-2.5 px-4 text-xs font-bold bg-chai-amber hover:bg-chai-amber-hover text-white rounded-xl shadow-porcelain-sm transition-all cursor-pointer"
                    >
                        Confirm Sync
                    </button>
                </div>
            </div>

        </div>
    );
}