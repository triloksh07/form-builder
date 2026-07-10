"use client";

import React, { useState } from 'react';

export default function SettingsPage() {
    const [workspaceName, setWorkspaceName] = useState('Chai Studio Lab');
    const [retentionDays, setRetentionDays] = useState('90');
    const [emailAlerts, setEmailAlerts] = useState(true);
    const [isPublicIndexed, setIsPublicIndexed] = useState(false);

    const [copiedKey, setCopiedKey] = useState(false);
    const mockApiKey = 'sk_chai_live_550e8400e29b41d4a716446655440000';

    const handleCopyToken = () => {
        navigator.clipboard.writeText(mockApiKey);
        setCopiedKey(true);
        setTimeout(() => setCopiedKey(false), 2000);
    };

    return (
        <div className="h-full w-full overflow-y-auto p-6 sm:p-10 max-w-3xl mx-auto space-y-10 text-left animate-fadeIn font-sans">

            {/* Page Title Anchor */}
            <div className="border-b border-chai-border pb-4">
                <h1 className="text-xl font-bold tracking-tight text-chai-primary">Workspace Architecture Configuration</h1>
                <p className="text-xs text-chai-secondary mt-0.5">Manage your structural ingestion thresholds and webhook integrations.</p>
            </div>

            {/* Profile/Identity Config Unit */}
            <section className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-chai-muted">Metadata Profile</h3>
                <div className="bg-chai-surface border border-chai-border rounded-2xl p-6 shadow-porcelain-sm space-y-4">
                    <div className="space-y-1.5 max-w-md">
                        <label className="text-xs font-semibold text-chai-secondary block">Active Workspace Title</label>
                        <input
                            type="text"
                            value={workspaceName}
                            onChange={(e) => setWorkspaceName(e.target.value)}
                            className="w-full px-3.5 py-2 text-xs rounded-xl bg-chai-input/40 border border-chai-border focus:border-chai-amber outline-none text-chai-primary font-medium transition-colors"
                        />
                    </div>
                    <div className="space-y-1.5 max-w-xs">
                        <label className="text-xs font-semibold text-chai-secondary block">Payload Retention Period</label>
                        <select
                            value={retentionDays}
                            onChange={(e) => setRetentionDays(e.target.value)}
                            className="w-full px-3 py-2 text-xs rounded-xl bg-chai-input/40 border border-chai-border focus:border-chai-amber outline-none text-chai-primary font-medium cursor-pointer transition-colors"
                        >
                            <option value="30">30 Days (Standard Volatility)</option>
                            <option value="90">90 Days (Recommended)</option>
                            <option value="365">365 Days (Archival Backup)</option>
                        </select>
                    </div>
                </div>
            </section>

            {/* Runtime Feature Toggle Gates */}
            <section className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-chai-muted">Ingestion Feature Policies</h3>
                <div className="bg-chai-surface border border-chai-border rounded-2xl divide-y divide-chai-border shadow-porcelain-sm overflow-hidden">

                    {/* Toggle Block 1 */}
                    <div className="p-5 flex items-center justify-between gap-6">
                        <div className="space-y-0.5 text-left max-w-xl">
                            <label className="text-xs font-bold block text-chai-primary">Real-time Submission Alerts</label>
                            <span className="text-[11px] text-chai-secondary block leading-relaxed">
                                Transmit a structured transaction diagnostic dispatch directly to the account email anchor the second a form payload completes.
                            </span>
                        </div>
                        <button
                            type="button"
                            onClick={() => setEmailAlerts(!emailAlerts)}
                            className={`w-10 h-6 rounded-full relative transition-colors duration-200 cursor-pointer shrink-0 outline-none
                ${emailAlerts ? 'bg-chai-amber' : 'bg-chai-input border border-chai-border'}`}
                        >
                            <span className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-all shadow-sm ${emailAlerts ? 'left-5' : 'left-1'}`} />
                        </button>
                    </div>

                    {/* Toggle Block 2 */}
                    <div className="p-5 flex items-center justify-between gap-6">
                        <div className="space-y-0.5 text-left max-w-xl">
                            <label className="text-xs font-bold block text-chai-primary">Public Discovery Indexing</label>
                            <span className="text-[11px] text-chai-secondary block leading-relaxed">
                                Allow production links to be crawled openly by search indexing robots. Disable this to keep execution channels localized.
                            </span>
                        </div>
                        <button
                            type="button"
                            onClick={() => setIsPublicIndexed(!isPublicIndexed)}
                            className={`w-10 h-6 rounded-full relative transition-colors duration-200 cursor-pointer shrink-0 outline-none
                ${isPublicIndexed ? 'bg-chai-amber' : 'bg-chai-input border border-chai-border'}`}
                        >
                            <span className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-all shadow-sm ${isPublicIndexed ? 'left-5' : 'left-1'}`} />
                        </button>
                    </div>

                </div>
            </section>

            {/* Credentials Integration Ledger */}
            <section className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-chai-muted">Developer Security Interface</h3>
                <div className="bg-chai-surface border border-chai-border rounded-2xl p-6 shadow-porcelain-sm text-left space-y-3">
                    <div className="space-y-1">
                        <h4 className="text-xs font-bold text-chai-primary">Live API Access Key</h4>
                        <p className="text-[11px] text-chai-secondary leading-relaxed">
                            Authenticate customized internal servers to pull active JSON response models programmatically via terminal shell loops.
                        </p>
                    </div>

                    <div className="flex items-center gap-2 max-w-md pt-1">
                        <div className="flex-grow p-2.5 bg-chai-subtle border border-chai-border rounded-xl font-mono text-[10px] text-chai-secondary select-all truncate">
                            {mockApiKey}
                        </div>
                        <button
                            type="button"
                            onClick={handleCopyToken}
                            className={`px-4 py-2.5 text-xs font-bold rounded-xl transition-all border shrink-0 cursor-pointer shadow-porcelain-sm
                ${copiedKey ? 'bg-emerald-500/10 border-emerald-500 text-emerald-600' : 'bg-chai-surface border-chai-border text-chai-primary hover:bg-chai-input'}`}
                        >
                            {copiedKey ? 'Copied ✓' : 'Copy'}
                        </button>
                    </div>
                </div>
            </section>

        </div>
    );
}