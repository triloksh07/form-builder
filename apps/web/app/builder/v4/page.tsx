"use client";

import React, { useState, useMemo } from 'react';

// Strict token implementation matching premium porcelain specifications
const tokens = {
    bgCanvas: "bg-[#F9F6F0]",
    bgSurface: "bg-[#FFFFFF]",
    bgInput: "bg-[#F3EFE9]/50",
    bgSubtle: "bg-[#FBF9F6]",
    textPrimary: "text-[#2B2724]",
    textSecondary: "text-[#706961]",
    textMuted: "text-[#A39B92]",
    borderSubtle: "border-[#EFEAE2]",
    borderInteractive: "border-[#E5DEC9] focus-within:border-[#A76D5B]",
    accentClay: "bg-[#A76D5B] hover:bg-[#915B4C] text-white",
    accentFocus: "focus:ring-4 focus:ring-[#A76D5B]/10",
    shadowSmooth: "shadow-[0_4px_20px_-4px_rgba(167,109,91,0.05)]",
    shadowLarge: "shadow-[0_20px_50px_-12px_rgba(43,39,36,0.08)]"
};

type ScreenRouter = 'dashboard' | 'builder' | 'published';
type QuestionType = 'short_text' | 'single_select' | 'rating' | 'date';

interface FormField {
    id: string;
    type: QuestionType;
    question: string;
    placeholder: string;
    options: string[];
    isRequired: boolean;
}

interface FormMetadata {
    id: string;
    title: string;
    description: string;
    status: 'draft' | 'published';
    responseCount: number;
}

export default function ChaiFormsSuite() {
    // Navigation State Layout Router
    const [screen, setScreen] = useState<ScreenRouter>('dashboard');

    // Unified Data State Ledgers
    const [forms, setForms] = useState<FormMetadata[]>([
        { id: 'f-1', title: 'Q1 Developer Satisfaction Survey', description: 'Internal validation tracking on new SDK entry parameters.', status: 'published', responseCount: 34 },
        { id: 'f-2', title: 'Design Agency Lead Capture Loop', description: 'Vetting inbound studio projects and structural estimates.', status: 'draft', responseCount: 0 }
    ]);

    // Contextual Active State Configurations
    const [activeFormTitle, setActiveFormTitle] = useState('Product Discovery Loop');
    const [fields, setFields] = useState<FormField[]>([
        { id: 'q-1', type: 'single_select', question: 'What is your primary choice platform stack framework?', placeholder: '', options: ['Next.js Monorepo', 'Vite Application Client', 'Remix Node Server Engine'], isRequired: true },
        { id: 'q-2', type: 'rating', question: 'How do you rate the speed of our inline schema compiler?', placeholder: '', options: [], isRequired: false }
    ]);
    const [activeFieldId, setActiveFieldId] = useState<string>('q-1');
    const [userSubmissionStep, setUserSubmissionStep] = useState<number>(0);

    // Memoized Lookup Computations to isolate structural layout loops from rendering updates
    const activeFieldInstance = useMemo(() => {
        return fields.find(f => f.id === activeFieldId) || fields[0] || null;
    }, [fields, activeFieldId]);

    // Form Creation Setup Sequence
    const handleCreateNewFormInit = () => {
        setActiveFormTitle('Untitled Feedback Blueprint');
        const defaultField: FormField = {
            id: `q_${Date.now().toString(36)}`,
            type: 'short_text',
            question: 'What is your principal workspace email coordinates?',
            placeholder: 'name@workspace.io',
            options: [],
            isRequired: true
        };
        setFields([defaultField]);
        setActiveFieldId(defaultField.id);
        setScreen('builder');
    };

    const handleAddFieldBlock = (type: QuestionType) => {
        const generatedField: FormField = {
            id: `q_${Math.random().toString(36).substring(4, 8)}`,
            type,
            question: `New ${type.replace('_', ' ')} structural prompt`,
            placeholder: type === 'short_text' ? 'Provide descriptive response parameters...' : '',
            options: type === 'single_select' ? ['Choice Option Alpha', 'Choice Option Beta'] : [],
            isRequired: false
        };
        setFields((prev) => [...prev, generatedField]);
        setActiveFieldId(generatedField.id);
    };

    const handleModifyActiveProperty = (key: keyof FormField, value: any) => {
        setFields((prev) => prev.map(f => f.id === activeFieldId ? { ...f, [key]: value } : f));
    };

    const handleOptionStringMutation = (index: number, textString: string) => {
        if (!activeFieldInstance || !activeFieldInstance.options) return;
        const dynamicOptionsArray = [...activeFieldInstance.options];
        dynamicOptionsArray[index] = textString;
        handleModifyActiveProperty('options', dynamicOptionsArray);
    };

    const handleAppendOptionElement = () => {
        if (!activeFieldInstance || !activeFieldInstance.options) return;
        handleModifyActiveProperty('options', [...activeFieldInstance.options, `New Option ${activeFieldInstance.options.length + 1}`]);
    };

    const handlePurgeFieldItem = (id: string, event: React.MouseEvent) => {
        event.stopPropagation();
        const cleanFields = fields.filter(f => f.id !== id);
        setFields(cleanFields);
        if (activeFieldId === id && cleanFields.length > 0) {
            setActiveFieldId(cleanFields[0].id);
        }
    };

    const handleCompileAndDeploy = () => {
        const generatedId = `f-${Math.random().toString(36).substring(4, 7)}`;
        const freshMetaEntry: FormMetadata = {
            id: generatedId,
            title: activeFormTitle,
            description: 'Programmatically deployed builder workspace model framework.',
            status: 'published',
            responseCount: 0
        };
        setForms((prev) => [freshMetaEntry, ...prev]);
        setUserSubmissionStep(0);
        setScreen('published');
    };

    return (
        <div className={`h-screen w-screen overflow-hidden flex flex-col antialiased select-none ${tokens.bgCanvas} ${tokens.textPrimary}`}>

            {/* 1. Global Navigation Frame Layer */}
            {screen !== 'published' && (
                <header className={`h-16 w-full bg-white border-b ${tokens.borderSubtle} px-6 flex items-center justify-between z-30 shrink-0 select-none`}>
                    <div className="flex items-center gap-4">
                        <span className="text-lg font-bold tracking-tight cursor-pointer" onClick={() => setScreen('dashboard')}>☕ ChaiForms</span>
                        <div className="h-4 w-px bg-[#E5DEC9]" />
                        <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#A76D5B]" />
                            <span className="text-[11px] font-mono tracking-wider font-semibold uppercase text-[#A39B92]">Workspace Sandbox Console</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setScreen('dashboard')}
                            className={`text-xs font-semibold py-1.5 px-3.5 rounded-lg border transition-all ${screen === 'dashboard' ? 'bg-[#F3EFE9]/80 border-[#A76D5B] text-[#2B2724]' : 'bg-white border-[#E5DEC9] text-[#706961] hover:bg-[#FBF9F6]'}`}
                        >
                            Dashboard Overview
                        </button>
                        <button
                            onClick={() => setScreen('builder')}
                            className={`text-xs font-semibold py-1.5 px-3.5 rounded-lg border transition-all ${screen === 'builder' ? 'bg-[#F3EFE9]/80 border-[#A76D5B] text-[#2B2724]' : 'bg-white border-[#E5DEC9] text-[#706961] hover:bg-[#FBF9F6]'}`}
                        >
                            Studio Designer
                        </button>
                    </div>
                </header>
            )}

            {/* 2. Core Operational Workspace Flow Split Views */}
            <div className="flex-grow w-full overflow-hidden relative">

                {/* SCREEN 1: Centralized Creator Management Dashboard Layout */}
                {screen === 'dashboard' && (
                    <div className="h-full w-full overflow-y-auto px-6 py-10 max-w-5xl mx-auto space-y-8 animate-fadeIn">

                        {/* Upper Dashboard Deck Banner Component */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-6 border-[#EFEAE2]">
                            <div>
                                <h1 className="text-2xl font-bold tracking-tight text-[#2B2724]">Forms Management Hub</h1>
                                <p className={`text-xs ${tokens.textSecondary} mt-0.5`}>Configure interactive collection pipelines, inspect response health arrays, and manage active system endpoints.</p>
                            </div>
                            <button
                                onClick={handleCreateNewFormInit}
                                className={`text-xs font-semibold py-2.5 px-5 rounded-xl tracking-tight transition-all shadow-sm shrink-0 ${tokens.accentClay} ${tokens.accentFocus}`}
                            >
                                + Instantiate Form Project
                            </button>
                        </div>

                        {/* Structured Platform Analytics Widgets Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {[
                                { label: "Aggregate Response Ingestions", numericVal: "34 payloads", secondaryMeta: "Monitored active systems data stream" },
                                { label: "Edge Core Endpoint Health", numericVal: "100.00%", secondaryMeta: "Global cluster operational performance state" },
                                { label: "Mean Form Retention Time", numericVal: "1m 14s", secondaryMeta: "High-attention layout multi-step tracking metrics" }
                            ].map((card, cIdx) => (
                                <div key={cIdx} className={`bg-white border ${tokens.borderSubtle} ${tokens.shadowSmooth} rounded-xl p-5 text-left`}>
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#A39B92] block">{card.label}</span>
                                    <span className="text-xl font-bold text-[#2B2724] mt-1.5 block tracking-tight">{card.numericVal}</span>
                                    <span className="text-[10px] text-[#706961] mt-1 block">{card.secondaryMeta}</span>
                                </div>
                            ))}
                        </div>

                        {/* Dynamic Managed Repositories List Stack */}
                        <div className="space-y-3 text-left">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-[#A39B92] block">Current Local Relational Models</span>

                            <div className="border border-[#EFEAE2] rounded-xl bg-white divide-y divide-[#EFEAE2] shadow-sm overflow-hidden">
                                {forms.map((item) => (
                                    <div key={item.id} className="p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-[#FBF9F6]/50 transition-colors">
                                        <div className="space-y-1 min-w-0 max-w-xl">
                                            <div className="flex items-center gap-2.5 flex-wrap">
                                                <h4 className="text-sm font-bold tracking-tight text-[#2B2724] truncate">{item.title}</h4>
                                                <span className={`text-[9px] font-mono tracking-widest font-bold uppercase px-2 py-0.5 rounded ${item.status === 'published' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-amber-50 text-amber-800 border border-amber-200'}`}>
                                                    {item.status}
                                                </span>
                                            </div>
                                            <p className="text-xs text-[#706961] line-clamp-1">{item.description}</p>
                                        </div>

                                        <div className="flex items-center gap-6 shrink-0 self-end sm:self-center text-xs font-medium text-[#706961]">
                                            <div>Payloads Ingested: <strong className="text-[#2B2724]">{item.responseCount}</strong></div>
                                            <button
                                                onClick={() => { setActiveFormTitle(item.title); setScreen('builder'); }}
                                                className="text-xs font-bold text-[#A76D5B] hover:text-[#915B4C] transition-colors"
                                            >
                                                Modify Studio Design →
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                )}

                {/* SCREEN 2: Optimized Visual Studio Layer (Fixed-Panels Layout) */}
                {screen === 'builder' && (
                    <div className="h-full w-full flex flex-col lg:flex-row overflow-hidden animate-fadeIn">

                        {/* PANEL LEFT: Static Width Blueprint Stepper Section */}
                        <aside className="w-full lg:w-64 bg-white border-b lg:border-b-0 lg:border-r border-[#EFEAE2] flex flex-col justify-between shrink-0 h-1/3 lg:h-full text-left">
                            <div className="p-4 flex flex-col overflow-hidden h-full space-y-4">
                                <span className="text-[10px] font-bold uppercase tracking-wider text-[#A39B92] block shrink-0">Form Structure Nodes</span>

                                {/* Scrollable list frame */}
                                <div className="flex-grow overflow-y-auto space-y-1 pr-1 custom-scroll">
                                    {fields.map((f, index) => (
                                        <div
                                            key={f.id}
                                            onClick={() => setActiveFieldId(f.id)}
                                            className={`group p-3 rounded-xl border text-xs font-medium cursor-pointer transition-all flex items-center justify-between gap-3
                        ${activeFieldId === f.id ? 'border-[#A76D5B] bg-[#F9F6F0] text-[#2B2724] font-bold shadow-sm' : 'border-transparent text-[#706961] hover:bg-[#F3EFE9]/20'}`}
                                        >
                                            <div className="flex items-center gap-2 min-w-0">
                                                <span className="font-mono text-[10px] text-[#A39B92]">0{index + 1}</span>
                                                <span className="truncate">{f.question || 'Empty Question Prompt'}</span>
                                            </div>
                                            <button
                                                onClick={(event) => handlePurgeFieldItem(f.id, event)}
                                                className="text-red-700 font-bold opacity-0 group-hover:opacity-60 hover:!opacity-100 transition-opacity px-1"
                                            >
                                                ×
                                            </button>
                                        </div>
                                    ))}
                                </div>

                                {/* Fixed operational toolbox component grid inside side frame */}
                                <div className="pt-3 border-t border-[#EFEAE2] space-y-2 shrink-0">
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#A39B92] block">Append Input Vector</span>
                                    <div className="grid grid-cols-2 gap-1 text-[11px] font-medium text-[#706961]">
                                        <button onClick={() => handleAddFieldBlock('short_text')} className="p-2 border border-[#EFEAE2] rounded-lg bg-white hover:bg-[#F3EFE9]/30 text-left truncate">📝 Text Input</button>
                                        <button onClick={() => handleAddFieldBlock('single_select')} className="p-2 border border-[#EFEAE2] rounded-lg bg-white hover:bg-[#F3EFE9]/30 text-left truncate">🔘 Choice Chip</button>
                                        <button onClick={() => handleAddFieldBlock('rating')} className="p-2 border border-[#EFEAE2] rounded-lg bg-white hover:bg-[#F3EFE9]/30 text-left truncate">⭐ Scale Select</button>
                                        <button onClick={() => handleAddFieldBlock('date')} className="p-2 border border-[#EFEAE2] rounded-lg bg-white hover:bg-[#F3EFE9]/30 text-left truncate">📅 Date Target</button>
                                    </div>
                                </div>
                            </div>

                            {/* Action triggering deployment footer wrapper */}
                            <div className="p-4 border-t border-[#EFEAE2] bg-[#FBF9F6] shrink-0">
                                <button
                                    onClick={handleCompileAndDeploy}
                                    className={`w-full py-2.5 px-4 text-xs font-bold rounded-xl tracking-tight text-center shadow-sm transition-all ${tokens.accentClay} ${tokens.accentFocus}`}
                                >
                                    Compile & Deploy Live →
                                </button>
                            </div>
                        </aside>

                        {/* PANEL CENTER: Fixed Isolated Live View Simulator Viewport Box */}
                        <main className="flex-grow h-2/3 lg:h-full bg-[#F3EFE9]/40 p-6 sm:p-10 flex items-center justify-center overflow-y-auto">
                            {activeFieldInstance ? (
                                <div className={`w-full max-w-lg bg-white border border-[#EFEAE2] rounded-2xl ${tokens.shadowLarge} p-8 sm:p-12 text-left transition-all min-h-[280px] flex flex-col justify-between relative`}>
                                    <div>
                                        <div className="flex items-center gap-2 mb-3">
                                            <span className="text-[9px] font-bold uppercase tracking-widest text-[#A76D5B] bg-[#EBDCD7]/40 px-2 py-0.5 rounded">Active Block Frame Preview</span>
                                            {activeFieldInstance.isRequired && <span className="text-xs text-red-600 font-bold">* Required</span>}
                                        </div>

                                        <h2 className="text-xl font-bold tracking-tight text-[#2B2724] leading-snug break-words">
                                            {activeFieldInstance.question || 'Define question parameter values...'}
                                        </h2>

                                        {/* Rendering dynamic fields viewports depending on active choice types */}
                                        <div className="mt-8 w-full">
                                            {activeFieldInstance.type === 'short_text' && (
                                                <div className="w-full border-b border-[#E5DEC9] py-2">
                                                    <span className="text-xs text-[#A39B92] italic select-none">
                                                        {activeFieldInstance.placeholder || 'No placeholder configured...'}
                                                    </span>
                                                </div>
                                            )}

                                            {activeFieldInstance.type === 'date' && (
                                                <div className="inline-flex items-center gap-3 px-3 py-2 border border-[#E5DEC9] bg-[#FAFAFA] rounded-xl text-xs text-[#706961] font-mono">
                                                    <span>YYYY-MM-DD</span>
                                                    <span className="opacity-40">📅</span>
                                                </div>
                                            )}

                                            {activeFieldInstance.type === 'rating' && (
                                                <div className="flex gap-2">
                                                    {[1, 2, 3, 4, 5].map(v => (
                                                        <div key={v} className="w-10 h-10 border border-[#E5DEC9] bg-[#FAFAFA] rounded-xl flex items-center justify-center font-mono font-bold text-xs text-[#A39B92] select-none">
                                                            {v}
                                                        </div>
                                                    ))}
                                                </div>
                                            )}

                                            {activeFieldInstance.type === 'single_select' && activeFieldInstance.options && (
                                                <div className="space-y-2 max-w-sm">
                                                    {activeFieldInstance.options.map((opt, oIdx) => (
                                                        <div key={oIdx} className="w-full p-3 border border-[#D9E2DA] bg-[#E3ECE4]/20 rounded-xl text-xs font-semibold text-[#3B433C] flex items-center gap-3">
                                                            <span className="w-4 h-4 rounded-full border bg-white flex items-center justify-center text-[9px] text-[#A76D5B] font-bold font-mono">{String.fromCharCode(65 + oIdx)}</span>
                                                            <span className="truncate">{opt}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <div className="mt-8 pt-4 border-t border-[#F0EAE1] flex justify-between items-center">
                                        <div className="w-20 h-3 bg-[#F3EFE9] rounded" />
                                        <div className="w-14 h-6 bg-[#A76D5B]/10 rounded-md" />
                                    </div>
                                </div>
                            ) : (
                                <div className="text-xs font-medium text-[#A39B92]">Initialize input configuration blocks to review canvas properties.</div>
                            )}
                        </main>

                        {/* PANEL RIGHT: Static Width Control Attribute Customizer Panel Column */}
                        <aside className="w-full lg:w-72 bg-white border-t lg:border-t-0 lg:border-l border-[#EFEAE2] flex flex-col shrink-0 h-1/3 lg:h-full text-left overflow-y-auto p-5 space-y-5">
                            {activeFieldInstance ? (
                                <div className="space-y-5">
                                    <div className="flex items-center justify-between border-b pb-2 border-[#EFEAE2]">
                                        <span className="text-xs font-bold uppercase tracking-wider text-[#2B2724]">Block Parameters</span>
                                        <span className="text-[10px] font-bold font-mono text-white bg-[#A76D5B] px-2 py-0.5 rounded uppercase tracking-wide">
                                            {activeFieldInstance.type.replace('_', ' ')}
                                        </span>
                                    </div>

                                    {/* Attribute Row 1: Core Prompt Text Setting */}
                                    <div className="flex flex-col gap-1.5">
                                        <label className="text-[10px] font-bold uppercase tracking-wider text-[#706961]">Display Prompt Text</label>
                                        <textarea
                                            rows={3}
                                            value={activeFieldInstance.question}
                                            onChange={(e) => handleModifyActiveProperty('question', e.target.value)}
                                            className="w-full text-xs px-3 py-2 border rounded-xl bg-[#FAFAFA] border-[#E5DEC9] focus:border-[#A76D5B] outline-none resize-none transition-colors"
                                        />
                                    </div>

                                    {/* Attribute Row 2: Conditional Input Placeholder Config strings */}
                                    {activeFieldInstance.type === 'short_text' && (
                                        <div className="flex flex-col gap-1.5 animate-fadeIn">
                                            <label className="text-[10px] font-bold uppercase tracking-wider text-[#706961]">Input Mask Placeholder Hint</label>
                                            <input
                                                type="text"
                                                value={activeFieldInstance.placeholder}
                                                onChange={(e) => handleModifyActiveProperty('placeholder', e.target.value)}
                                                className="w-full text-xs px-3 py-2 border rounded-xl bg-[#FAFAFA] border-[#E5DEC9] focus:border-[#A76D5B] outline-none transition-colors"
                                            />
                                        </div>
                                    )}

                                    {/* Attribute Row 3: Multichoice Option Strings Mutation Loop Block */}
                                    {activeFieldInstance.type === 'single_select' && activeFieldInstance.options && (
                                        <div className="space-y-2 pt-2 border-t border-[#EFEAE2] animate-fadeIn">
                                            <label className="text-[10px] font-bold uppercase tracking-wider text-[#706961] block">Configure Action Labels</label>
                                            <div className="space-y-1.5">
                                                {activeFieldInstance.options.map((optionText, oIndex) => (
                                                    <input
                                                        key={oIndex}
                                                        type="text"
                                                        value={optionText}
                                                        onChange={(e) => handleOptionStringMutation(oIndex, e.target.value)}
                                                        className="w-full text-xs px-3 py-1.5 border rounded-lg bg-[#FAFAFA] border-[#E5DEC9] focus:border-[#A76D5B] outline-none transition-colors"
                                                    />
                                                ))}
                                            </div>
                                            <button
                                                type="button" onClick={handleAppendOptionElement}
                                                className="text-[11px] font-bold text-[#A76D5B] hover:text-[#915B4C] transition-colors mt-1 block"
                                            >
                                                + Append Choice Variable
                                            </button>
                                        </div>
                                    )}

                                    {/* Attribute Row 4: Constraint Validation Configuration Overrides */}
                                    <div className="pt-3 border-t border-[#EFEAE2]">
                                        <label className="flex items-center gap-2 cursor-pointer select-none text-xs font-semibold text-[#706961]">
                                            <input
                                                type="checkbox"
                                                checked={activeFieldInstance.isRequired}
                                                onChange={(e) => handleModifyActiveProperty('isRequired', e.target.checked)}
                                                className="rounded border-[#E5DEC9] text-[#A76D5B] focus:ring-[#A76D5B]/10 w-3.5 h-3.5"
                                            />
                                            <span>Enforce Validation Check</span>
                                        </label>
                                    </div>

                                </div>
                            ) : (
                                <div className="text-xs text-[#A39B92] text-center pt-6">Select an item row node parameter to inspect attributes.</div>
                            )}
                        </aside>
                    </div>
                )}

                {/* SCREEN 3: Standalone Public Link Execution Pipeline (Distraction-Free Multi-step View) */}
                {screen === 'published' ? (
                    <div className="absolute inset-0 z-50 h-full w-full bg-[#F9F6F0] flex flex-col justify-center items-center px-6 animate-fadeIn">

                        {/* Top Operations Tracker bar info panel */}
                        <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-50">
                            <div className="flex items-center gap-2 bg-white border border-[#EFEAE2] px-3 py-1 rounded-full shadow-sm">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-[#706961]">Live Deployment View Mode</span>
                            </div>
                            <button
                                onClick={() => setScreen('dashboard')}
                                className="text-xs font-bold text-white bg-[#2B2724] px-3 py-1.5 rounded-xl hover:bg-black shadow-md transition-colors"
                            >
                                Exit Deployment Link Simulator ×
                            </button>
                        </div>

                        {/* Immersive Distraction Free Flow Container Card Panel */}
                        <div className={`w-full max-w-2xl bg-white border border-[#EFEAE2] ${tokens.shadowLarge} rounded-3xl p-10 sm:p-16 min-h-[380px] flex flex-col justify-between relative transition-all`}>

                            {userSubmissionStep < fields.length ? (
                                <div className="space-y-6 my-auto animate-fadeIn">
                                    <div>
                                        <span className="text-[10px] font-bold font-mono tracking-widest text-[#A76D5B] block mb-2 uppercase">
                                            Question 0{userSubmissionStep + 1} of 0{fields.length}
                                        </span>
                                        <h3 className="text-xl sm:text-2xl font-bold text-[#2B2724] tracking-tight leading-tight">
                                            {fields[userSubmissionStep].question}
                                        </h3>
                                    </div>

                                    {/* Rendering public components inputs execution flows based on dynamic array steps */}
                                    <div className="w-full max-w-md pt-2">
                                        {fields[userSubmissionStep].type === 'short_text' && (
                                            <input
                                                type="text"
                                                autoFocus
                                                placeholder={fields[userSubmissionStep].placeholder || 'Type response data choice...'}
                                                className="w-full bg-transparent border-b-2 border-[#E5DEC9] focus:border-[#A76D5B] text-base py-2 outline-none transition-colors placeholder:text-[#A39B92]/70 font-medium"
                                            />
                                        )}

                                        {fields[userSubmissionStep].type === 'date' && (
                                            <input
                                                type="date"
                                                autoFocus
                                                className="px-4 py-3 border border-[#E5DEC9] rounded-xl text-sm font-medium outline-none bg-[#FAFAFA] text-[#706961] focus:border-[#A76D5B]"
                                            />
                                        )}

                                        {fields[userSubmissionStep].type === 'rating' && (
                                            <div className="flex gap-2">
                                                {[1, 2, 3, 4, 5].map(num => (
                                                    <button
                                                        key={num} type="button"
                                                        onClick={() => { if (userSubmissionStep < fields.length) setUserSubmissionStep(userSubmissionStep + 1); }}
                                                        className="w-12 h-12 rounded-xl border border-[#E5DEC9] bg-white hover:bg-[#F9F6F0] text-sm font-bold text-[#706961] hover:border-[#A76D5B] hover:text-[#A76D5B] focus:ring-4 focus:ring-[#A76D5B]/10 transition-all flex items-center justify-center shadow-sm"
                                                    >
                                                        {num}
                                                    </button>
                                                ))}
                                            </div>
                                        )}

                                        {fields[userSubmissionStep].type === 'single_select' && fields[userSubmissionStep].options && (
                                            <div className="space-y-2">
                                                {fields[userSubmissionStep].options.map((option, idx) => (
                                                    <button
                                                        key={idx} type="button"
                                                        onClick={() => { if (userSubmissionStep < fields.length) setUserSubmissionStep(userSubmissionStep + 1); }}
                                                        className="w-full text-left p-4 border border-[#E5DEC9] bg-[#FAFAFA] hover:bg-[#F9F6F0] hover:border-[#A76D5B] rounded-xl text-xs font-semibold flex items-center gap-3 transition-all group shadow-sm"
                                                    >
                                                        <span className="w-5 h-5 rounded bg-white border border-[#E5DEC9] group-hover:border-[#A76D5B] font-mono font-bold text-[10px] text-[#A76D5B] flex items-center justify-center transition-colors">
                                                            {String.fromCharCode(65 + idx)}
                                                        </span>
                                                        <span className="truncate">{option}</span>
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ) : (
                                // Safe end state success splash visualization panel
                                <div className="my-auto text-center space-y-4 animate-fadeIn flex flex-col items-center justify-center">
                                    <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center text-lg font-bold shadow-sm">✓</div>
                                    <h4 className="text-xl font-bold tracking-tight text-[#2B2724]">Submission Captured Successfully</h4>
                                    <p className="text-xs text-[#706961] max-w-sm leading-relaxed">Your workflow response values have been processed by validation layers and securely logged into the active database index records.</p>
                                </div>
                            )}

                            {/* Lower footer actions trigger row mapping public flow movements */}
                            {userSubmissionStep < fields.length && (
                                <div className="w-full border-t border-[#EFEAE2] pt-5 flex items-center justify-between shrink-0 mt-6">
                                    <span className="text-[10px] font-mono font-bold uppercase text-[#A39B92]">Keyboard Navigation Bound ↵</span>
                                    <div className="flex items-center gap-1.5">
                                        <button
                                            disabled={userSubmissionStep === 0}
                                            onClick={() => setUserSubmissionStep(userSubmissionStep - 1)}
                                            className="text-xs font-bold py-2 px-3.5 border border-[#E5DEC9] bg-white text-[#706961] rounded-xl hover:bg-[#FBF9F6] disabled:opacity-20 transition-all shadow-sm"
                                        >
                                            ← Back
                                        </button>
                                        <button
                                            onClick={() => setUserSubmissionStep(userSubmissionStep + 1)}
                                            className={`text-xs font-bold py-2 px-4 rounded-xl shadow-sm transition-all ${tokens.accentClay}`}
                                        >
                                            {userSubmissionStep === fields.length - 1 ? "Complete Actions Submit" : "Next Segment →"}
                                        </button>
                                    </div>
                                </div>
                            )}

                        </div>
                    </div>
                ) : null}

            </div>
        </div>
    );
}