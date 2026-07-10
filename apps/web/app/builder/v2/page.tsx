"use client";

import React, { useState } from 'react';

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
};

type FieldType = 'short_text' | 'long_text' | 'email' | 'number' | 'single_select' | 'rating' | 'date';

interface FormField {
    id: string;
    type: FieldType;
    question: string;
    placeholder: string;
    isRequired: boolean;
    options?: string[]; // Specifically for single_select variants
}

export default function FormBuilderDashboard() {
    const [formTitle, setFormTitle] = useState('Customer Onboarding Discovery');
    const [fields, setFields] = useState<FormField[]>([
        {
            id: 'step-1',
            type: 'single_select',
            question: 'How did you first discover our workspace tool set?',
            placeholder: '',
            isRequired: true,
            options: ['Social Media Channels', 'Word of Mouth / Colleague', 'Search Engine Result']
        },
        {
            id: 'step-2',
            type: 'rating',
            question: 'How would you rate your configuration experience with our APIs so far?',
            placeholder: '',
            isRequired: false
        }
    ]);

    const [activeFieldId, setActiveFieldId] = useState<string>('step-1');

    // Find the current active object safely for structural edits
    const activeField = fields.find(f => f.id === activeFieldId) || fields[0];

    const handleAddField = (type: FieldType) => {
        const newId = `field_${Math.random().toString(36).substring(4, 8)}`;
        const newElement: FormField = {
            id: newId,
            type,
            question: `Untitled ${type.replace('_', ' ')} Question`,
            placeholder: type === 'date' ? 'YYYY-MM-DD' : 'Type your answer here...',
            isRequired: false,
            ...(type === 'single_select' && { options: ['Option 1', 'Option 2'] })
        };
        setFields([...fields, newElement]);
        setActiveFieldId(newId);
    };

    const handleUpdateActiveField = (key: keyof FormField, value: any) => {
        setFields(fields.map(f => f.id === activeFieldId ? { ...f, [key]: value } : f));
    };

    const handleUpdateOption = (index: number, value: string) => {
        if (!activeField || !activeField.options) return;
        const updatedOptions = [...activeField.options];
        updatedOptions[index] = value;
        handleUpdateActiveField('options', updatedOptions);
    };

    const handleAddOption = () => {
        if (!activeField || !activeField.options) return;
        handleUpdateActiveField('options', [...activeField.options, `Option ${activeField.options.length + 1}`]);
    };

    const handleDeleteField = (id: string) => {
        const remaining = fields.filter(f => f.id !== id);
        setFields(remaining);
        if (activeFieldId === id && remaining.length > 0) {
            setActiveFieldId(remaining[0].id);
        }
    };

    return (
        <div className={`min-h-screen relative font-sans antialiased ${tokens.bgCanvas} ${tokens.textPrimary} flex flex-col`}>

            {/* 1. Global Workspace Header Control Row */}
            <header className={`bg-white border-b ${tokens.borderSubtle} px-6 h-16 flex items-center justify-between shrink-0 relative z-20 shadow-sm`}>
                <div className="flex items-center gap-4">
                    <span className="text-xl">☕</span>
                    <div className="h-4 w-px bg-[#E5DEC9]" />
                    <input
                        type="text"
                        value={formTitle}
                        onChange={(e) => setFormTitle(e.target.value)}
                        className="font-semibold text-sm bg-transparent border-b border-transparent hover:border-[#E5DEC9] focus:border-[#A76D5B] focus:outline-none transition-colors px-1"
                    />
                </div>

                <div className="flex items-center gap-3 text-xs">
                    <span className="text-[#706961] font-medium bg-[#F3EFE9] px-2.5 py-1 rounded-md">🛠️ Designer Mode</span>
                    <button className={`font-semibold py-2 px-4 rounded-lg transition-all shadow-sm ${tokens.accentClay} ${tokens.accentFocus}`}>
                        Publish Form
                    </button>
                </div>
            </header>

            {/* 2. Main Three-Panel Split Architecture */}
            <div className="flex-grow flex flex-col lg:flex-row overflow-hidden relative z-10">

                {/* PANEL A: Form Steps / Pipeline Navigator (Left Column) */}
                <aside className={`w-full lg:w-64 bg-white border-b lg:border-b-0 lg:border-r ${tokens.borderSubtle} p-4 flex flex-col justify-between shrink-0`}>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#A39B92]">
                            <span>Form Questions</span>
                            <span>{fields.length} Steps</span>
                        </div>

                        {/* List sequence elements */}
                        <div className="space-y-1 max-h-[320px] lg:max-h-none overflow-y-auto">
                            {fields.map((field, idx) => (
                                <div
                                    key={field.id}
                                    onClick={() => setActiveFieldId(field.id)}
                                    className={`w-full text-left p-3 rounded-xl border text-xs font-medium cursor-pointer transition-all flex items-center justify-between group
                    ${activeFieldId === field.id
                                            ? 'border-[#A76D5B] bg-[#F9F6F0] text-[#2B2724] font-semibold shadow-sm'
                                            : 'border-transparent hover:bg-[#F3EFE9]/30 text-[#706961]'
                                        }`}
                                >
                                    <div className="flex items-center gap-2.5 min-w-0">
                                        <span className="text-[#A39B92] font-mono text-[10px] shrink-0">0{idx + 1}</span>
                                        <span className="truncate">{field.question || 'Untitled Question'}</span>
                                    </div>
                                    <button
                                        onClick={(e) => { e.stopPropagation(); handleDeleteField(field.id); }}
                                        className="text-red-700 opacity-0 group-hover:opacity-60 hover:!opacity-100 font-bold px-1 transition-opacity"
                                    >
                                        ×
                                    </button>
                                </div>
                            ))}
                        </div>

                        {/* Quick-add actions matrix injection layer */}
                        <div className="pt-2 border-t border-[#EFEAE2] space-y-1.5">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-[#A39B92] block mb-1">Insert Component</span>
                            <div className="grid grid-cols-2 gap-1 text-[11px] font-medium text-[#706961]">
                                <button onClick={() => handleAddField('short_text')} className="p-2 border rounded-lg bg-white hover:bg-[#F3EFE9]/30 text-left">📝 Short Text</button>
                                <button onClick={() => handleAddField('single_select')} className="p-2 border rounded-lg bg-white hover:bg-[#F3EFE9]/30 text-left">🔘 Choice</button>
                                <button onClick={() => handleAddField('rating')} className="p-2 border rounded-lg bg-white hover:bg-[#F3EFE9]/30 text-left">⭐ Rating</button>
                                <button onClick={() => handleAddField('date')} className="p-2 border rounded-lg bg-white hover:bg-[#F3EFE9]/30 text-left">📅 Date Box</button>
                            </div>
                        </div>
                    </div>
                </aside>

                {/* PANEL B: Central Dynamic Canvas (The Live UI Simulation Area) */}
                <main className="flex-grow p-6 sm:p-12 flex items-center justify-center bg-[#F3EFE9]/30 overflow-y-auto">
                    {activeField ? (
                        <div className={`w-full max-w-xl bg-white border ${tokens.borderSubtle} rounded-2xl shadow-xl p-8 sm:p-12 transition-all`}>
                            <div className="flex flex-col text-left">

                                {/* Active question indicator badge */}
                                <div className="text-[10px] font-bold uppercase tracking-widest text-[#A76D5B] mb-3">
                                    Interactive Preview Mode {activeField.isRequired && <span className="text-red-500">*</span>}
                                </div>

                                {/* The simulated active visual question block */}
                                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#2B2724] mb-6">
                                    {activeField.question || 'Type your question prompt in the side editor...'}
                                </h2>

                                {/* Simulated live type responses rendering matrix */}
                                <div className="w-full">
                                    {activeField.type === 'short_text' && (
                                        <input type="text" disabled placeholder={activeField.placeholder || "Type your response choice here..."} className={`w-full bg-transparent border-b border-[#E5DEC9] py-2 text-sm outline-none disabled:opacity-70`} />
                                    )}

                                    {activeField.type === 'date' && (
                                        <input type="date" disabled className="px-3 py-2 rounded-lg border border-[#E5DEC9] bg-[#FAFAFA] text-xs font-medium text-[#706961] outline-none" />
                                    )}

                                    {activeField.type === 'rating' && (
                                        <div className="flex gap-2">
                                            {[1, 2, 3, 4, 5].map((num) => (
                                                <div key={num} className="w-10 h-10 rounded-lg border border-[#E5DEC9] bg-[#FAFAFA] flex items-center justify-center font-semibold text-xs text-[#A39B92] cursor-not-allowed">
                                                    {num}
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {activeField.type === 'single_select' && activeField.options && (
                                        <div className="space-y-2 max-w-sm">
                                            {activeField.options.map((option, oIdx) => (
                                                <div key={oIdx} className="w-full p-3 text-xs font-medium border border-[#D9E2DA] bg-[#E3ECE4]/20 rounded-xl text-left text-[#3B433C] flex items-center gap-3">
                                                    <span className="w-4 h-4 rounded-full border border-[#A76D5B]/30 flex items-center justify-center text-[9px] text-[#A76D5B] font-mono font-bold bg-white">{String.fromCharCode(65 + oIdx)}</span>
                                                    <span>{option}</span>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>

                            </div>
                        </div>
                    ) : (
                        <div className="text-xs text-[#A39B92] font-medium">Please add or select a question block target to preview elements.</div>
                    )}
                </main>

                {/* PANEL C: Element Feature Configurator (Right Context Sidebar Column) */}
                <aside className={`w-full lg:w-72 bg-white border-t lg:border-t-0 lg:border-l ${tokens.borderSubtle} p-5 space-y-5 shrink-0 overflow-y-auto`}>
                    {activeField ? (
                        <div className="space-y-4 text-left">
                            <div className="flex items-center justify-between border-b pb-2 border-[#EFEAE2]">
                                <span className="text-xs font-bold uppercase tracking-wider text-[#2B2724]">Block Settings</span>
                                <span className="text-[10px] font-semibold text-[#A76D5B] bg-[#EBDCD7]/50 px-2 py-0.5 rounded capitalize">
                                    {activeField.type.replace('_', ' ')}
                                </span>
                            </div>

                            {/* Edit Question Copy parameter */}
                            <div className="flex flex-col gap-1.5">
                                <label className="text-[11px] font-semibold text-[#706961]">Question Text Prompt</label>
                                <textarea
                                    rows={3}
                                    value={activeField.question}
                                    onChange={(e) => handleUpdateActiveField('question', e.target.value)}
                                    className={`w-full text-xs px-3 py-2 rounded-lg outline-none transition-all border resize-none bg-[#FAFAFA] ${tokens.borderInteractive}`}
                                />
                            </div>

                            {/* Dynamic contextual sub options editing for Multiple Choice properties */}
                            {activeField.type === 'single_select' && activeField.options && (
                                <div className="space-y-2 pt-2 border-t border-[#EFEAE2]">
                                    <label className="text-[11px] font-semibold text-[#706961] block">Configure Multiple Options</label>
                                    {activeField.options.map((option, oIdx) => (
                                        <input
                                            key={oIdx}
                                            type="text"
                                            value={option}
                                            onChange={(e) => handleUpdateOption(oIdx, e.target.value)}
                                            className={`w-full text-xs px-3 py-2 rounded-lg outline-none border bg-[#FAFAFA] ${tokens.borderInteractive}`}
                                        />
                                    ))}
                                    <button
                                        type="button"
                                        onClick={handleAddOption}
                                        className="text-[11px] text-[#A76D5B] font-semibold hover:underline mt-1 block"
                                    >
                                        + Add New Custom Option
                                    </button>
                                </div>
                            )}

                            {/* Structural placeholder editing variable toggles mapping short strings */}
                            {activeField.type === 'short_text' && (
                                <div className="flex flex-col gap-1.5 pt-2 border-t border-[#EFEAE2]">
                                    <label className="text-[11px] font-semibold text-[#706961]">Input Mask Placeholder</label>
                                    <input
                                        type="text"
                                        value={activeField.placeholder}
                                        onChange={(e) => handleUpdateActiveField('placeholder', e.target.value)}
                                        className={`w-full text-xs px-3 py-2 rounded-lg outline-none border bg-[#FAFAFA] ${tokens.borderInteractive}`}
                                    />
                                </div>
                            )}

                            {/* Basic behavior configuration rules overrides checks */}
                            <div className="pt-4 border-t border-[#EFEAE2]">
                                <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-[#706961]">
                                    <input
                                        type="checkbox"
                                        checked={activeField.isRequired}
                                        onChange={(e) => handleUpdateActiveField('isRequired', e.target.checked)}
                                        className="rounded border-[#E5DEC9] text-[#A76D5B] focus:ring-[#A76D5B]/20"
                                    />
                                    <span>Enforce Required Field Rule</span>
                                </label>
                            </div>

                        </div>
                    ) : (
                        <div className="text-xs text-[#A39B92] text-center pt-8">Select a field element step vector to initialize configuration.</div>
                    )}
                </aside>

            </div>
        </div>
    );
}