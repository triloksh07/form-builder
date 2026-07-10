"use client";

import React, { useState } from 'react';

// Explicit type structures to ensure correct component mapping
interface FormField {
    id: string;
    type: 'short_text' | 'single_select' | 'rating' | 'date';
    question: string;
    placeholder: string;
    options: string[];
}

export default function PublicFormViewer({
    fields = [
        {
            id: 'init-1',
            type: 'single_select',
            question: 'Which workspace tier matches your production runtime size?',
            placeholder: '',
            options: ['Solo Creator Studio (1 Developer)', 'Product Engineering Unit (2-15 Devs)', 'Global Enterprise Cluster']
        },
        {
            id: 'init-2',
            type: 'rating',
            question: 'How critical is zero-layout friction to your core audience retention metrics?',
            placeholder: '',
            options: []
        },
        {
            id: 'init-3',
            type: 'short_text',
            question: 'What is your principal communication coordinate email?',
            placeholder: 'name@workspace.dev',
            options: []
        }
    ],
    formTitle = "Audience Alignment Survey",
    onExitViewer = () => console.log("Exit preview timeline triggered.")
}: {
    fields?: FormField[];
    formTitle?: string;
    onExitViewer?: () => void;
}) {
    const [currentStep, setCurrentStep] = useState<number>(0);
    const [isCompleted, setIsCompleted] = useState<boolean>(false);
    const [answers, setAnswers] = useState<Record<string, string>>({});
    const [textInputValue, setTextInputValue] = useState<string>('');

    const activeField = fields[currentStep]!;

    // Primary response handler to log inputs and control steps securely
    const handleSelectAnswer = (value: string) => {
        const updatedAnswers = { ...answers, [activeField.id]: value };
        setAnswers(updatedAnswers);

        // Clear passive text field buffer values between layout steps
        setTextInputValue('');

        if (currentStep < fields.length - 1) {
            setCurrentStep(prev => prev + 1);
        } else {
            console.log("Finalized Relational Payload Stack:", updatedAnswers);
            setIsCompleted(true);
        }
    };

    return (
        <div className="fixed inset-0 z-50 h-screen w-screen bg-chai-canvas text-chai-primary flex flex-col justify-between p-6 overflow-hidden font-sans">

            {/* Background Micro Geometry Grid Underlay */}
            <div className="absolute inset-0 pointer-events-none pattern-bg-grid z-0" />

            {/* 1. Header Frame Layer */}
            <header className="w-full max-w-4xl mx-auto flex items-center justify-between relative z-10 select-none">
                <div className="flex items-center gap-2.5 bg-chai-surface border border-chai-border px-3.5 py-1.5 rounded-full shadow-porcelain-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-chai-secondary truncate max-w-[200px]">
                        {formTitle}
                    </span>
                </div>
                <button
                    type="button"
                    onClick={onExitViewer}
                    className="text-xs font-bold text-white bg-chai-primary px-3.5 py-2 rounded-xl hover:bg-black transition-colors cursor-pointer shadow-porcelain-sm"
                >
                    Exit Form View ×
                </button>
            </header>

            {/* 2. Focused Dynamic Content Deck */}
            <main className="w-full flex-grow flex items-center justify-center relative z-10 my-8">
                <div className="w-full max-w-xl bg-chai-surface border border-chai-border shadow-porcelain-lg rounded-3xl p-8 sm:p-12 min-h-[380px] flex flex-col justify-between relative transition-all">

                    {!isCompleted && activeField ? (
                        <div className="space-y-6 my-auto animate-fadeIn text-left">

                            {/* Question Position Meta Label */}
                            <div>
                                <span className="text-[10px] font-bold font-mono tracking-widest text-chai-amber block mb-2 uppercase">
                                    Question 0{currentStep + 1} of 0{fields.length}
                                </span>
                                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-chai-primary leading-tight">
                                    {activeField.question}
                                </h3>
                            </div>

                            {/* DYNAMIC FIELD CONDITIONAL RENDERING ENGINE */}
                            <div className="w-full pt-2">

                                {/* OPTION TYPE A: Short Form Free Text Inputs */}
                                {activeField.type === 'short_text' && (
                                    <div className="space-y-4">
                                        <input
                                            type="text"
                                            autoFocus
                                            value={textInputValue}
                                            placeholder={activeField.placeholder || 'Type your message criteria here...'}
                                            onChange={(e) => setTextInputValue(e.target.value)}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' && textInputValue.trim()) {
                                                    handleSelectAnswer(textInputValue.trim());
                                                }
                                            }}
                                            className="w-full bg-transparent border-b-2 border-chai-border-active focus:border-chai-amber text-base sm:text-lg py-2 outline-none transition-colors placeholder:text-chai-muted/60 font-medium text-chai-primary"
                                        />
                                        <p className="text-[10px] text-chai-muted font-mono font-semibold">Press Enter ↵ to log value</p>
                                    </div>
                                )}

                                {/* OPTION TYPE B: Native Multi-Step Choice Chips */}
                                {activeField.type === 'single_select' && activeField.options && (
                                    <div className="space-y-2.5">
                                        {activeField.options.map((optionText, idx) => (
                                            <button
                                                key={idx}
                                                type="button"
                                                onClick={() => handleSelectAnswer(optionText)}
                                                className="w-full text-left p-4 border border-chai-border bg-chai-input/30 hover:bg-chai-canvas hover:border-chai-amber rounded-xl text-xs font-semibold flex items-center justify-between transition-all group shadow-porcelain-sm cursor-pointer"
                                            >
                                                <div className="flex items-center gap-3 min-w-0">
                                                    <span className="w-5 h-5 rounded bg-chai-surface border border-chai-border group-hover:border-chai-amber font-mono font-bold text-[10px] text-chai-amber flex items-center justify-center transition-colors shrink-0">
                                                        {String.fromCharCode(65 + idx)}
                                                    </span>
                                                    <span className="truncate text-chai-secondary group-hover:text-chai-primary">{optionText}</span>
                                                </div>
                                                <span className="text-chai-amber opacity-0 group-hover:opacity-100 text-[10px] font-mono transition-opacity pr-1">Select →</span>
                                            </button>
                                        ))}
                                    </div>
                                )}

                                {/* OPTION TYPE C: Balanced 1-5 Numerical Linear Scale */}
                                {activeField.type === 'rating' && (
                                    <div className="space-y-4">
                                        <div className="flex gap-2">
                                            {[1, 2, 3, 4, 5].map(num => (
                                                <button
                                                    key={num}
                                                    type="button"
                                                    onClick={() => handleSelectAnswer(`${num}/5 Stars`)}
                                                    className="w-12 h-12 rounded-xl border border-chai-border bg-chai-surface hover:bg-chai-canvas font-mono font-bold text-xs text-chai-secondary hover:border-chai-amber hover:text-chai-amber transition-all flex items-center justify-center shadow-porcelain-sm cursor-pointer"
                                                >
                                                    {num}
                                                </button>
                                            ))}
                                        </div>
                                        <div className="flex justify-between max-w-[260px] text-[10px] font-mono text-chai-muted font-bold px-1">
                                            <span>Low Friction</span>
                                            <span>Highly Critical</span>
                                        </div>
                                    </div>
                                )}

                                {/* OPTION TYPE D: ISO Calendar Target Pickers */}
                                {activeField.type === 'date' && (
                                    <input
                                        type="date"
                                        autoFocus
                                        onChange={(e) => {
                                            if (e.target.value) handleSelectAnswer(e.target.value);
                                        }}
                                        className="px-4 py-3 border border-chai-border rounded-xl text-xs font-semibold outline-none bg-chai-input/50 focus:border-chai-amber text-chai-primary shadow-porcelain-sm"
                                    />
                                )}

                            </div>
                        </div>
                    ) : (
                        /* Immersive Completion Success Splash Canvas Block */
                        <div className="my-auto text-center space-y-4 animate-fadeIn flex flex-col items-center justify-center">
                            <div className="w-12 h-12 rounded-full bg-chai-amber-tint/40 text-chai-amber border border-chai-amber/20 flex items-center justify-center text-lg font-bold shadow-porcelain-sm">
                                ✓
                            </div>
                            <h4 className="text-xl font-bold tracking-tight text-chai-primary">Submission Securely Captured</h4>
                            <p className="text-xs text-chai-secondary max-w-sm leading-relaxed">
                                Thank you for completing this form workspace blueprint. Your responses have been indexed and saved directly to the database layer.
                            </p>
                            <button
                                type="button"
                                onClick={() => { setCurrentStep(0); setIsCompleted(false); setAnswers({}); }}
                                className="text-[11px] font-bold text-chai-amber hover:underline pt-2 cursor-pointer"
                            >
                                🔄 Restart Interactive Flow Simulation
                            </button>
                        </div>
                    )}

                    {/* 3. Lower Action Navigation Stepper Row */}
                    {/* {!isCompleted && (
                        <div className="w-full border-t border-chai-border pt-5 flex items-center justify-between shrink-0 mt-6 select-none">
                            <span className="text-[9px] font-mono font-bold uppercase text-chai-muted">
                                {activeField?.type === 'short_text' ? 'Press Enter ↵ to advance' : 'Clicking option advances automatically'}
                            </span>
                            <div className="flex items-center gap-1.5 ml-auto">
                                <button
                                    disabled={currentStep === 0}
                                    onClick={() => setCurrentStep(prev => prev - 1)}
                                    className="text-xs font-bold py-2 px-3.5 border border-chai-border bg-chai-surface text-chai-secondary rounded-xl hover:bg-chai-input disabled:opacity-20 transition-all shadow-porcelain-sm cursor-pointer"
                                >
                                    ← Back
                                </button>
                            </div>
                        </div>
                    )} */}

                    {/* 3. Lower Action Navigation Stepper Row */}
                    {!isCompleted && (
                        <div className="w-full border-t border-chai-border pt-5 flex items-center justify-between shrink-0 mt-6 select-none animate-fadeIn">

                            {/* Micro-hint tracker helper */}
                            <span className="text-[9px] font-mono font-bold uppercase text-chai-muted hidden sm:inline-block">
                                {activeField?.type === 'short_text' ? 'Press Enter ↵ or click Next' : 'Selection advances automatically'}
                            </span>

                            {/* Balanced Action Button Cluster */}
                            <div className="flex items-center gap-2 ml-auto w-full sm:w-auto justify-between sm:justify-end">

                                <button
                                    type="button"
                                    disabled={currentStep === 0}
                                    onClick={() => setCurrentStep(prev => prev - 1)}
                                    className="text-xs font-bold py-2 px-4 border border-chai-border bg-chai-surface text-chai-secondary rounded-xl hover:bg-chai-input disabled:opacity-20 disabled:hover:bg-chai-surface transition-all shadow-porcelain-sm cursor-pointer"
                                >
                                    ← Back
                                </button>

                                {currentStep === fields.length - 1 ? (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            // If text input type has data, capture it before finishing
                                            if (activeField.type === 'short_text' && textInputValue.trim()) {
                                                handleSelectAnswer(textInputValue.trim());
                                            } else {
                                                // Direct commit layout sequence
                                                console.log("Finalized Relational Payload Stack:", answers);
                                                setIsCompleted(true);
                                            }
                                        }}
                                        className="text-xs font-bold py-2 px-5 bg-chai-amber hover:bg-chai-amber-hover text-white rounded-xl shadow-porcelain-md transition-all cursor-pointer"
                                    >
                                        Submit Form ✓
                                    </button>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            if (activeField.type === 'short_text' && textInputValue.trim()) {
                                                handleSelectAnswer(textInputValue.trim());
                                            } else {
                                                // Advance safely to next step index parameter
                                                setCurrentStep(prev => prev + 1);
                                            }
                                        }}
                                        className="text-xs font-bold py-2 px-4 border border-chai-border bg-chai-surface text-chai-primary rounded-xl hover:bg-chai-input transition-all shadow-porcelain-sm cursor-pointer"
                                    >
                                        Next →
                                    </button>
                                )}

                            </div>
                        </div>
                    )}

                </div>
            </main>

            {/* 4. Bottom Global Progress Tracking Rule */}
            <footer className="w-full max-w-xl mx-auto select-none pt-2">
                <div className="w-full h-1 bg-chai-border rounded-full overflow-hidden">
                    <div
                        className="h-full bg-chai-amber transition-all duration-300 ease-out"
                        style={{ width: `${isCompleted ? 100 : (currentStep / fields.length) * 100}%` }}
                    />
                </div>
            </footer>

        </div>
    );
}