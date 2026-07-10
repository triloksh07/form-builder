"use client";

import React, { useState, useMemo } from 'react';

type DashboardTab = 'builder' | 'analytics' | 'responses';
type FieldType = 'short_text' | 'single_select' | 'rating' | 'date';

interface FormField {
    id: string;
    type: FieldType;
    question: string;
    placeholder: string;
    options: string[];
}

export default function CreatorDashboard({ onLaunchPublicView }: { onLaunchPublicView: (fields: FormField[], title: string) => void }) {
    // Nested Dashboard Routing State
    const [activeTab, setActiveTab] = useState<DashboardTab>('builder');

    // Core State Engine
    const [formTitle, setFormTitle] = useState('Audience Discovery Survey');
    const [fields, setFields] = useState<FormField[]>([
        { id: 'q-1', type: 'single_select', question: 'What is your primary choice platform stack framework?', placeholder: '', options: ['Next.js App Router', 'Vite Client', 'Remix Server Engine'] },
        { id: 'q-2', type: 'rating', question: 'How would you rate your team\'s deployment speed?', placeholder: '' }
    ]);
    const [activeFieldId, setActiveFieldId] = useState<string>('q-1');

    // Mock Data Ledger for Analytics and Responses
    const stats = { totalViews: 420, submissions: 256, completionRate: '60.9%' };
    const mockSubmissions = [
        { id: 'sub-1', timestamp: '2026-05-24 10:42', values: { 'q-1': 'Next.js App Router', 'q-2': '5/5' } },
        { id: 'sub-2', timestamp: '2026-05-23 18:15', values: { 'q-1': 'Remix Server Engine', 'q-2': '4/5' } },
    ];

    const activeField = useMemo(() => fields.find(f => f.id === activeFieldId) || fields[0], [fields, activeFieldId]);

    // Action Methods
    const handleAddField = (type: FieldType) => {
        const newField: FormField = {
            id: `q-${Math.random().toString(36).substring(2, 6)}`,
            type,
            question: `New ${type.replace('_', ' ')} structural prompt`,
            placeholder: type === 'short_text' ? 'Provide descriptive placeholder hint...' : '',
            options: type === 'single_select' ? ['Option Alpha', 'Option Beta'] : []
        };
        setFields([...fields, newField]);
        setActiveFieldId(newField.id);
    };

    const handleUpdateField = (key: keyof FormField, value: any) => {
        setFields(fields.map(f => f.id === activeFieldId ? { ...f, [key]: value } : f));
    };

    return (
        <div className="h-screen w-screen overflow-hidden bg-chai-canvas text-chai-primary flex flex-col font-sans">

            {/* 1. Dashboard Sub-Header Workspace Switcher */}
            <header className="h-16 w-full bg-chai-surface border-b border-chai-border px-6 flex items-center justify-between z-20 shrink-0">
                <div className="flex items-center gap-6">
                    <input
                        type="text"
                        value={formTitle}
                        onChange={(e) => setFormTitle(e.target.value)}
                        className="font-bold text-sm bg-transparent border-b border-transparent hover:border-chai-border-active focus:border-chai-amber outline-none py-0.5 transition-colors"
                    />
                    <nav className="flex gap-1 p-1 bg-chai-input rounded-xl text-xs font-semibold">
                        {(['builder', 'analytics', 'responses'] as DashboardTab[]).map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-3 py-1.5 rounded-lg capitalize cursor-pointer transition-all ${activeTab === tab ? 'bg-chai-surface text-chai-primary shadow-porcelain-sm' : 'text-chai-muted hover:text-chai-secondary'}`}
                            >
                                {tab}
                            </button>
                        ))}
                    </nav>
                </div>

                <button
                    onClick={() => onLaunchPublicView(fields, formTitle)}
                    className="text-xs font-bold bg-chai-amber hover:bg-chai-amber-hover text-white px-4 py-2 rounded-xl transition-all shadow-porcelain-sm cursor-pointer"
                >
                    View Live Form ↗
                </button>
            </header>

            {/* 2. Primary Tab Views Router */}
            <div className="flex-grow overflow-hidden relative">

                {/* SUB-VIEW 1: Interactive Studio Form Builder */}
                {activeTab === 'builder' && (
                    <div className="h-full w-full flex flex-col lg:flex-row overflow-hidden animate-fadeIn">

                        {/* Left Block Blueprint Layer */}
                        <aside className="w-full lg:w-64 bg-chai-surface border-b lg:border-b-0 lg:border-r border-chai-border p-4 flex flex-col justify-between shrink-0 h-1/3 lg:h-full text-left">
                            <div className="flex flex-col overflow-hidden h-full space-y-4">
                                <span className="text-[10px] font-bold uppercase tracking-wider text-chai-muted block">Structure Map</span>
                                <div className="flex-grow overflow-y-auto space-y-1">
                                    {fields.map((f, i) => (
                                        <button
                                            key={f.id}
                                            onClick={() => setActiveFieldId(f.id)}
                                            className={`w-full text-left p-3 rounded-xl border text-xs font-medium transition-all flex items-center gap-2.5 cursor-pointer
                        ${activeFieldId === f.id ? 'border-chai-amber bg-chai-canvas font-bold' : 'border-transparent text-chai-secondary hover:bg-chai-input/40'}`}
                                        >
                                            <span className="font-mono text-[10px] text-chai-muted">0{i + 1}</span>
                                            <span className="truncate">{f.question}</span>
                                        </button>
                                    ))}
                                </div>
                                <div className="pt-3 border-t border-chai-border space-y-1.5">
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-chai-muted block">Add New Block</span>
                                    <div className="grid grid-cols-2 gap-1 text-[11px] font-semibold text-chai-secondary">
                                        <button onClick={() => handleAddField('short_text')} className="p-2 border border-chai-border rounded-lg bg-chai-surface hover:bg-chai-input text-left truncate cursor-pointer">📝 Input</button>
                                        <button onClick={() => handleAddField('single_select')} className="p-2 border border-chai-border rounded-lg bg-chai-surface hover:bg-chai-input text-left truncate cursor-pointer">🔘 Choice</button>
                                        <button onClick={() => handleAddField('rating')} className="p-2 border border-chai-border rounded-lg bg-chai-surface hover:bg-chai-input text-left truncate cursor-pointer">⭐ Rating</button>
                                        <button onClick={() => handleAddField('date')} className="p-2 border border-chai-border rounded-lg bg-chai-surface hover:bg-chai-input text-left truncate cursor-pointer">📅 Date</button>
                                    </div>
                                </div>
                            </div>
                        </aside>

                        {/* Central Blueprint Live Render Canvas Viewport */}
                        <main className="flex-grow bg-chai-input/30 p-6 sm:p-10 flex items-center justify-center overflow-y-auto">
                            <div className="w-full max-w-lg bg-chai-surface border border-chai-border rounded-2xl shadow-porcelain-lg p-8 sm:p-12 text-left min-h-[250px] flex flex-col justify-between">
                                <div>
                                    <span className="text-[9px] font-bold uppercase tracking-widest text-chai-amber bg-chai-amber-tint/40 px-2 py-0.5 rounded inline-block mb-3">Live Component View</span>
                                    <h2 className="text-xl font-bold tracking-tight text-chai-primary leading-snug">{activeField?.question}</h2>

                                    <div className="mt-6 w-full">
                                        {activeField?.type === 'short_text' && (
                                            <div className="border-b border-chai-border-active py-2 text-xs text-chai-muted italic select-none">
                                                {activeField.placeholder || 'No placeholder custom text defined...'}
                                            </div>
                                        )}
                                        {activeField?.type === 'rating' && (
                                            <div className="flex gap-2">
                                                {[1, 2, 3, 4, 5].map(v => <div key={v} className="w-9 h-9 border border-chai-border bg-chai-canvas rounded-xl flex items-center justify-center font-mono text-xs text-chai-muted">{v}</div>)}
                                            </div>
                                        )}
                                        {activeField?.type === 'single_select' && (
                                            <div className="space-y-1.5 max-w-xs">
                                                {activeField.options.map((opt, oIdx) => (
                                                    <div key={oIdx} className="p-2.5 text-xs font-medium border border-chai-border bg-chai-canvas rounded-xl flex items-center gap-2 text-chai-secondary">
                                                        <span className="w-4 h-4 rounded-full border bg-chai-surface flex items-center justify-center text-[9px] text-chai-amber font-mono font-bold">{oIdx + 1}</span>
                                                        <span className="truncate">{opt}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                        {activeField?.type === 'date' && <div className="p-2 border border-chai-border bg-chai-canvas rounded-xl text-xs font-mono text-chai-muted inline-block">YYYY-MM-DD 📅</div>}
                                    </div>
                                </div>
                            </div>
                        </main>

                        {/* Right Configuration Bar */}
                        <aside className="w-full lg:w-64 bg-chai-surface border-t lg:border-t-0 lg:border-l border-chai-border flex flex-col p-4 text-left space-y-4 shrink-0 overflow-y-auto">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-chai-primary border-b pb-1 border-chai-border block">Block Settings</span>
                            <div className="flex flex-col gap-1">
                                <label className="text-[10px] font-bold text-chai-secondary uppercase">Prompt Label</label>
                                <textarea
                                    rows={3} value={activeField?.question}
                                    onChange={(e) => handleUpdateField('question', e.target.value)}
                                    className="w-full text-xs px-2.5 py-2 border rounded-xl bg-chai-input/40 border-chai-border focus:border-chai-amber outline-none resize-none transition-colors"
                                />
                            </div>
                            {activeField?.type === 'short_text' && (
                                <div className="flex flex-col gap-1">
                                    <label className="text-[10px] font-bold text-chai-secondary uppercase">Placeholder Hint</label>
                                    <input
                                        type="text" value={activeField.placeholder}
                                        onChange={(e) => handleUpdateField('placeholder', e.target.value)}
                                        className="w-full text-xs px-2.5 py-1.5 border rounded-xl bg-chai-input/40 border-chai-border focus:border-chai-amber outline-none transition-colors"
                                    />
                                </div>
                            )}
                        </aside>
                    </div>
                )}

                {/* SUB-VIEW 2: Live Analytics Overview */}
                {activeTab === 'analytics' && (
                    <div className="h-full w-full overflow-y-auto p-6 sm:p-10 max-w-4xl mx-auto space-y-8 text-left animate-fadeIn">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {[
                                { label: 'Form Traffic Views', val: stats.totalViews },
                                { label: 'Payload Submissions', val: stats.submissions },
                                { label: 'Ingestion Completion Rate', val: stats.completionRate }
                            ].map((stat, sIdx) => (
                                <div key={sIdx} className="bg-chai-surface border border-chai-border p-5 rounded-2xl shadow-porcelain-sm">
                                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-chai-muted block">{stat.label}</span>
                                    <span className="text-2xl font-bold tracking-tight text-chai-primary block mt-1">{stat.val}</span>
                                </div>
                            ))}
                        </div>
                        <div className="bg-chai-surface border border-chai-border rounded-2xl p-6">
                            <h3 className="text-sm font-bold tracking-tight mb-2">Performance Vector Log</h3>
                            <p className="text-xs text-chai-secondary">Data collection engine reporting continuous 100% submission retention uptime limits.</p>
                            <div className="h-32 bg-chai-input/50 rounded-xl mt-4 border border-chai-border flex items-center justify-center text-xs text-chai-muted font-mono">[Visual Log Stream Component Mock]</div>
                        </div>
                    </div>
                )}

                {/* SUB-VIEW 3: Incoming Response Payload Data Inspecting */}
                {activeTab === 'responses' && (
                    <div className="h-full w-full overflow-y-auto p-6 sm:p-10 max-w-4xl mx-auto text-left space-y-4 animate-fadeIn">
                        <span className="text-xs font-bold uppercase tracking-wider text-chai-muted block">Relational Submission Database Ledger</span>
                        <div className="border border-chai-border rounded-xl bg-chai-surface divide-y divide-chai-border shadow-porcelain-sm overflow-hidden">
                            {mockSubmissions.map((sub) => (
                                <div key={sub.id} className="p-4 text-xs font-medium hover:bg-chai-canvas/50 transition-colors space-y-2">
                                    <div className="flex items-center justify-between text-[10px] text-chai-muted font-mono">
                                        <span>ID: {sub.id}</span>
                                        <span>{sub.timestamp}</span>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-chai-secondary">
                                        {Object.entries(sub.values).map(([qId, value]) => (
                                            <div key={qId} className="bg-chai-canvas/40 border border-chai-border p-2 rounded-lg">
                                                <span className="text-[10px] text-chai-muted block uppercase font-mono">{fields.find(f => f.id === qId)?.question || qId}</span>
                                                <span className="font-semibold text-chai-primary mt-0.5 block">{value}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
}