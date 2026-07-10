"use client";

import React, { useState } from 'react';

// Unified Premium Porcelain Aesthetic Token Mapping
const tokens = {
    bgCanvas: "bg-[#F9F6F0]",
    bgSurface: "bg-[#FFFFFF]",
    bgInput: "bg-[#F3EFE9]/60",
    bgSubtle: "bg-[#FBF9F6]",
    textPrimary: "text-[#2B2724]",
    textSecondary: "text-[#706961]",
    textMuted: "text-[#A39B92]",
    borderSubtle: "border-[#EFEAE2]",
    borderInteractive: "border-[#E5DEC9] focus-within:border-[#A76D5B]",
    accentClay: "bg-[#A76D5B] hover:bg-[#915B4C] text-white",
    accentFocus: "focus:ring-4 focus:ring-[#A76D5B]/10",
};

type ScreenState = 'dashboard' | 'builder' | 'published';
type FieldType = 'short_text' | 'single_select' | 'rating' | 'date';

interface FormField {
    id: string;
    type: FieldType;
    question: string;
    placeholder: string;
    options?: string[];
}

interface FormModel {
    id: string;
    title: string;
    description: string;
    fieldsCount: number;
    status: 'draft' | 'published';
    submissions: number;
}

export default function ChaiFormsApplication() {
    // Navigation State Engine Matrix
    const [currentScreen, setCurrentScreen] = useState<ScreenState>('dashboard');

    // Data State Repositories
    const [formsList, setFormsList] = useState<FormModel[]>([
        { id: 'form-1', title: 'Q1 Product Feedback Loop', description: 'Internal testing indicators', fieldsCount: 3, status: 'published', submissions: 142 },
        { id: 'form-2', title: 'Design Agency Onboarding', description: 'Client vetting parameters', fieldsCount: 2, status: 'draft', submissions: 0 }
    ]);

    const [activeFormTitle, setActiveFormTitle] = useState('New Custom Survey Workspace');
    const [fields, setFields] = useState<FormField[]>([
        { id: 'f-1', type: 'single_select', question: 'What is your primary operational objective?', placeholder: '', options: ['Scale Platform Infrastructure', 'Optimize End-User Retention', 'Expand Engineering Team'] },
        { id: 'f-2', type: 'rating', question: 'How do you rate the clarity of our SDK integrations?', placeholder: '' }
    ]);

    const [activeFieldId, setActiveFieldId] = useState<string>('f-1');
    const [publicActiveStep, setPublicActiveStep] = useState<number>(0);

    // Active Context Handlers
    const activeField = fields.find(f => f.id === activeFieldId) || fields[0];

    const handleCreateNewFormInit = () => {
        setActiveFormTitle('Untitled Feedback Flow');
        setFields([
            { id: 'init-short', type: 'short_text', question: 'What is your primary contact email address?', placeholder: 'name@domain.com' }
        ]);
        setActiveFieldId('init-short');
        setCurrentScreen('builder');
    };

    const handleAddFieldToBuilder = (type: FieldType) => {
        const newId = `field_${Math.random().toString(36).substring(4, 8)}`;
        const newField: FormField = {
            id: newId,
            type,
            question: `New ${type.replace('_', ' ')} Question Target`,
            placeholder: 'Type default response constraints...',
            ...(type === 'single_select' && { options: ['Option Alpha', 'Option Beta'] })
        };
        setFields([...fields, newField]);
        setActiveFieldId(newId);
    };

    const handleUpdateFieldProperty = (key: keyof FormField, value: any) => {
        setFields(fields.map(f => f.id === activeFieldId ? { ...f, [key]: value } : f));
    };

    const handleFinalizeAndPublish = () => {
        // Sync newly generated template context down to persistent mock grid array
        const identityId = `form_${Math.random().toString(36).substring(5)}`;
        const newFormEntry: FormModel = {
            id: identityId,
            title: activeFormTitle,
            description: 'Programmatically deployed builder workspace model.',
            fieldsCount: fields.length,
            status: 'published',
            submissions: 0
        };
        setFormsList([newFormEntry, ...formsList]);
        setPublicActiveStep(0);
        setCurrentScreen('published'); // Immediately switch target to view live client layer
    };

    return (
        <div className={`min-h-screen ${tokens.bgCanvas} ${tokens.textPrimary} flex flex-col font-sans antialiased`}>

            {/* Structural Header Navigation Row (Hidden entirely on standalone client execution view) */}
            {currentScreen !== 'published' && (
                <nav className={`bg-white border-b ${tokens.borderSubtle} px-6 h-16 flex items-center justify-between shrink-0 relative z-30 shadow-sm`}>
                    <div className="flex items-center gap-6">
                        <span className="font-bold text-sm tracking-tight cursor-pointer" onClick={() => setCurrentScreen('dashboard')}>☕ ChaiForms</span>
                        <div className="h-4 w-px bg-[#E5DEC9]" />
                        <span className="text-xs font-semibold text-[#A39B92] capitalize">Console view / {currentScreen}</span>
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setCurrentScreen('dashboard')}
                            className={`text-xs font-medium px-3 py-1.5 rounded-lg border border-[#E5DEC9] transition-colors ${currentScreen === 'dashboard' ? 'bg-[#F3EFE9]' : 'bg-white'}`}
                        >
                            Dashboard Deck
                        </button>
                        <button
                            onClick={() => setCurrentScreen('builder')}
                            className={`text-xs font-medium px-3 py-1.5 rounded-lg border border-[#E5DEC9] transition-colors ${currentScreen === 'builder' ? 'bg-[#F3EFE9]' : 'bg-white'}`}
                        >
                            Active Studio Canvas
                        </button>
                    </div>
                </nav>
            )}

            {/* Dynamic Main Workspace Router Container */}
            <div className="flex-grow flex flex-col overflow-hidden relative">

                {/* SCREEN 1: Creators Core Control Dashboard View */}
                {currentScreen === 'dashboard' && (
                    <div className="flex-grow max-w-5xl w-full mx-auto p-6 sm:p-10 space-y-8 overflow-y-auto animate-fadeIn">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-6 border-[#EFEAE2]">
                            <div>
                                <h1 className="text-2xl font-bold tracking-tight">Forms Repository</h1>
                                <p className={`text-xs ${tokens.textSecondary} mt-1`}>Oversee workspace metrics and scale active response collection frameworks.</p>
                            </div>
                            <button
                                onClick={handleCreateNewFormInit}
                                className={`text-xs font-semibold py-2.5 px-4 rounded-xl shadow-sm transition-all ${tokens.accentClay} ${tokens.accentFocus}`}
                            >
                                + Create New Form
                            </button>
                        </div>

                        {/* Micro Dashboard Analytical Metrics Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {[
                                { title: "Total Tracked Ingestions", value: "142 entries", context: "Across all pipelines" },
                                { title: "SaaS Workspace Health", value: "99.98%", context: "Edge routing uptime" },
                                { title: "Average Completion Ratio", value: "64.2%", context: "+12% over Typeform baseline" }
                            ].map((metric, mIdx) => (
                                <div key={mIdx} className="bg-white border rounded-xl p-4 text-left shadow-sm border-[#EFEAE2]">
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#A39B92] block">{metric.title}</span>
                                    <span className="text-xl font-bold text-[#2B2724] mt-1 block">{metric.value}</span>
                                    <span className="text-[10px] text-[#706961] mt-0.5 block">{metric.context}</span>
                                </div>
                            ))}
                        </div>

                        {/* Active Render List Cards */}
                        <div className="space-y-3 text-left">
                            <span className="text-xs font-bold uppercase tracking-wider text-[#706961] block">Active Workspaces</span>
                            <div className="grid grid-cols-1 gap-3">
                                {formsList.map((form) => (
                                    <div key={form.id} className="bg-white border rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm border-[#EFEAE2] hover:border-[#E5DEC9] transition-colors">
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-2">
                                                <h3 className="text-sm font-semibold tracking-tight">{form.title}</h3>
                                                <span className={`text-[9px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded ${form.status === 'published' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                                                    {form.status}
                                                </span>
                                            </div>
                                            <p className="text-xs text-[#706961]">{form.description}</p>
                                        </div>
                                        <div className="flex items-center gap-6 text-xs text-[#706961]">
                                            <div><strong className="text-[#2B2724]">{form.fieldsCount}</strong> questions</div>
                                            <div><strong className="text-[#2B2724]">{form.submissions}</strong> responses</div>
                                            <button
                                                onClick={() => { setActiveFormTitle(form.title); setCurrentScreen('builder'); }}
                                                className="text-xs font-semibold text-[#A76D5B] hover:underline"
                                            >
                                                Edit Layout →
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* SCREEN 2: Polished Visual Studio Builder Workspace Canvas */}
                {currentScreen === 'builder' && (
                    <div className="flex-grow flex flex-col lg:flex-row overflow-hidden animate-fadeIn">

                        {/* Left Steps Panel */}
                        <aside className="w-full lg:w-64 bg-white border-b lg:border-b-0 lg:border-r border-[#EFEAE2] p-4 flex flex-col justify-between shrink-0 text-left">
                            <div className="space-y-4">
                                <span className="text-[10px] font-bold uppercase tracking-wider text-[#A39B92] block">Schema Layout Definition</span>
                                <div className="space-y-1">
                                    {fields.map((field, index) => (
                                        <div
                                            key={field.id}
                                            onClick={() => setActiveFieldId(field.id)}
                                            className={`p-3 rounded-xl border text-xs font-medium cursor-pointer transition-all flex items-center gap-2.5
                        ${activeFieldId === field.id ? 'border-[#A76D5B] bg-[#F9F6F0] font-semibold' : 'border-transparent text-[#706961]'}`}
                                        >
                                            <span className="font-mono text-[10px] text-[#A39B92]">0{index + 1}</span>
                                            <span className="truncate">{field.question}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="pt-3 border-t border-[#EFEAE2] space-y-1.5">
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#A39B92] block">Append User-Facing Elements</span>
                                    <div className="grid grid-cols-2 gap-1 text-[11px] font-medium text-[#706961]">
                                        <button onClick={() => handleAddFieldToBuilder('short_text')} className="p-2 border rounded-lg bg-white hover:bg-[#F3EFE9]/30 text-left">📝 Input</button>
                                        <button onClick={() => handleAddFieldToBuilder('single_select')} className="p-2 border rounded-lg bg-white hover:bg-[#F3EFE9]/30 text-left">🔘 Choices</button>
                                        <button onClick={() => handleAddFieldToBuilder('rating')} className="p-2 border rounded-lg bg-white hover:bg-[#F3EFE9]/30 text-left">⭐ Rating</button>
                                        <button onClick={() => handleAddFieldToBuilder('date')} className="p-2 border rounded-lg bg-white hover:bg-[#F3EFE9]/30 text-left">📅 Date</button>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4 border-t border-[#EFEAE2]">
                                <button
                                    onClick={handleFinalizeAndPublish}
                                    className={`w-full py-2 px-4 text-xs font-semibold rounded-xl text-center shadow-sm ${tokens.accentClay} ${tokens.accentFocus}`}
                                >
                                    Publish Deploy →
                                </button>
                            </div>
                        </aside>

                        {/* Central live rendering interactive mock viewport element */}
                        <main className="flex-grow p-6 sm:p-12 bg-[#F3EFE9]/30 flex items-center justify-center overflow-y-auto">
                            <div className="w-full max-w-lg bg-white border rounded-2xl shadow-xl p-8 sm:p-12 text-left relative">
                                <span className="text-[9px] font-bold uppercase tracking-widest text-[#A76D5B] block mb-2">Live Canvas View Sandbox</span>
                                <h2 className="text-xl font-bold tracking-tight mb-6">{activeField?.question}</h2>

                                <div className="w-full">
                                    {activeField?.type === 'short_text' && (
                                        <input type="text" disabled placeholder={activeField.placeholder || "Respondent inline container..."} className="w-full bg-transparent border-b border-[#E5DEC9] py-1.5 text-xs outline-none" />
                                    )}
                                    {activeField?.type === 'rating' && (
                                        <div className="flex gap-1.5">{[1, 2, 3, 4, 5].map(n => <div key={n} className="w-8 h-8 rounded-lg border flex items-center justify-center font-mono text-xs text-[#A39B92] bg-[#FAFAFA]">{n}</div>)}</div>
                                    )}
                                    {activeField?.type === 'single_select' && activeField.options && (
                                        <div className="space-y-1.5 max-w-xs">
                                            {activeField.options.map((opt, oIdx) => (
                                                <div key={oIdx} className="p-2.5 text-xs font-medium rounded-xl border border-[#D9E2DA] bg-[#E3ECE4]/20 text-[#3B433C] flex items-center gap-2">
                                                    <span className="w-4 h-4 rounded-full bg-white border text-[9px] flex items-center justify-center font-bold text-[#A76D5B]">{String.fromCharCode(65 + oIdx)}</span>
                                                    <span>{opt}</span>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </main>

                        {/* Right configuration side column settings bar */}
                        <aside className="w-full lg:w-64 bg-white border-t lg:border-t-0 lg:border-l border-[#EFEAE2] p-4 text-left space-y-4 shrink-0 overflow-y-auto">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-[#2B2724] block border-b pb-1">Block Adjustments</span>

                            <div className="flex flex-col gap-1">
                                <label className="text-[10px] font-semibold text-[#706961]">Prompt Label</label>
                                <textarea
                                    rows={3} value={activeField?.question}
                                    onChange={(e) => handleUpdateFieldProperty('question', e.target.value)}
                                    className="w-full text-xs px-2.5 py-2 border rounded-lg resize-none outline-none bg-[#FAFAFA] border-[#E5DEC9] focus:border-[#A76D5B]"
                                />
                            </div>

                            {activeField?.type === 'short_text' && (
                                <div className="flex flex-col gap-1">
                                    <label className="text-[10px] font-semibold text-[#706961]">Placeholder Hint</label>
                                    <input
                                        type="text" value={activeField.placeholder}
                                        onChange={(e) => handleUpdateFieldProperty('placeholder', e.target.value)}
                                        className="w-full text-xs px-2.5 py-1.5 border rounded-lg outline-none bg-[#FAFAFA] border-[#E5DEC9]"
                                    />
                                </div>
                            )}
                        </aside>
                    </div>
                )}

                {/* SCREEN 3: Immersive, Distraction-Free End-User Live Active Form Link Execution */}
                {currentScreen === 'published' && (
                    <div className="flex-grow flex flex-col justify-center items-center px-6 py-12 bg-[#F9F6F0] relative animate-fadeIn">

                        {/* Quick close simulator floating tag indicator */}
                        <div className="absolute top-6 right-6 flex items-center gap-2 z-50">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="text-[11px] font-mono text-[#706961] font-semibold uppercase tracking-wider bg-white px-2.5 py-1 rounded-md border border-[#EFEAE2]">Live Public Link Mode</span>
                            <button
                                onClick={() => setCurrentScreen('dashboard')}
                                className="text-[11px] font-semibold text-white bg-[#2B2724] px-2.5 py-1 rounded-md hover:bg-black transition-colors"
                            >
                                Exit Link Simulator ×
                            </button>
                        </div>

                        {/* Immersive questionnaire layout engine matrix */}
                        <div className="w-full max-w-2xl bg-white rounded-3xl border border-[#EFEAE2] shadow-2xl p-10 sm:p-16 text-left relative overflow-hidden min-h-[400px] flex flex-col justify-between">

                            {/* Dynamic incremental layout router block */}
                            {publicActiveStep < fields.length ? (
                                <div className="space-y-8 flex-grow flex flex-col justify-center">
                                    <div>
                                        <span className="text-xs font-bold font-mono text-[#A76D5B] tracking-wider block mb-2">
                                            QUESTION 0{publicActiveStep + 1} OF 0{fields.length}
                                        </span>
                                        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight leading-[1.25] text-[#2B2724]">
                                            {fields[publicActiveStep].question}
                                        </h2>
                                    </div>

                                    <div className="w-full max-w-md">
                                        {fields[publicActiveStep].type === 'short_text' && (
                                            <input
                                                type="text"
                                                placeholder={fields[publicActiveStep].placeholder || "Type your response match details..."}
                                                className="w-full bg-transparent border-b-2 border-[#E5DEC9] focus:border-[#A76D5B] py-2 text-base outline-none transition-colors placeholder:text-[#A39B92]"
                                            />
                                        )}

                                        {fields[publicActiveStep].type === 'rating' && (
                                            <div className="flex gap-2.5">
                                                {[1, 2, 3, 4, 5].map((num) => (
                                                    <button
                                                        key={num} type="button"
                                                        className="w-12 h-12 rounded-xl border border-[#E5DEC9] bg-white text-sm font-semibold hover:border-[#A76D5B] hover:bg-[#F9F6F0] transition-all flex items-center justify-center text-[#706961] focus:text-[#A76D5B] focus:ring-2 focus:ring-[#A76D5B]/20"
                                                    >
                                                        {num}
                                                    </button>
                                                ))}
                                            </div>
                                        )}

                                        {fields[publicActiveStep].type === 'single_select' && fields[publicActiveStep].options && (
                                            <div className="space-y-2">
                                                {fields[publicActiveStep].options.map((opt, index) => (
                                                    <button
                                                        key={index} type="button"
                                                        onClick={() => { if (publicActiveStep < fields.length) setPublicActiveStep(publicActiveStep + 1); }}
                                                        className="w-full text-left p-4 rounded-xl border border-[#E5DEC9] bg-[#FAFAFA] hover:bg-[#F9F6F0] hover:border-[#A76D5B] transition-all text-xs font-medium flex items-center gap-3 group"
                                                    >
                                                        <span className="w-5 h-5 rounded-md border bg-white flex items-center justify-center font-mono text-[10px] font-bold text-[#A76D5B] group-hover:bg-[#EBDCD7]/50">{String.fromCharCode(65 + index)}</span>
                                                        <span>{opt}</span>
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ) : (
                                // Success screen matrix once all active parameters hit absolute execution maximums
                                <div className="flex-grow flex flex-col justify-center items-center text-center space-y-4 animate-fadeIn">
                                    <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center text-xl font-bold">✓</div>
                                    <h3 className="text-xl font-bold tracking-tight">Submission Transmitted Successfully</h3>
                                    <p className="text-xs text-[#706961] max-w-sm">Your response metrics have been programmatically parsed and passed securely down to the active database ledger system.</p>
                                </div>
                            )}

                            {/* Lower execution sequencing trigger metrics line */}
                            {publicActiveStep < fields.length && (
                                <div className="w-full flex items-center justify-between border-t border-[#EFEAE2] pt-6 shrink-0 mt-8">
                                    <div className="text-[11px] text-[#A39B92] font-medium font-mono">Pressing Enter ↵ works natively</div>
                                    <div className="flex items-center gap-2">
                                        <button
                                            disabled={publicActiveStep === 0}
                                            onClick={() => setPublicActiveStep(publicActiveStep - 1)}
                                            className="text-xs font-semibold py-2 px-3 rounded-lg border text-[#706961] border-[#E5DEC9] disabled:opacity-30 bg-white"
                                        >
                                            ← Back
                                        </button>
                                        <button
                                            onClick={() => setPublicActiveStep(publicActiveStep + 1)}
                                            className={`text-xs font-semibold py-2 px-4 rounded-lg flex items-center gap-1 shadow-sm ${tokens.accentClay}`}
                                        >
                                            {publicActiveStep === fields.length - 1 ? "Complete Actions" : "Next Question"} <span>→</span>
                                        </button>
                                    </div>
                                </div>
                            )}

                        </div>
                    </div>
                )}

            </div>
        </div>
    );
}