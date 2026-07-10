"use client";

import React, { useState } from 'react';

interface FormField {
    id: string;
    type: 'short_text' | 'single_select' | 'rating' | 'date';
    question: string;
    placeholder: string;
    options: string[];
}

export default function PublicFormViewer({
    fields = [],
    formTitle = "Feedback Channel",
    onExitViewer
}: {
    fields: FormField[];
    formTitle: string;
    onExitViewer: () => void;
}) {
    const [currentStep, setCurrentStep] = useState<number>(0);
    const [isCompleted, setIsCompleted] = useState<boolean>(false);
    const [answers, setAnswers] = useState<Record<string, string>>({});

    const activeField = fields[currentStep];

    const handleCaptureAnswer = (value: string) => {
        setAnswers(prev => ({ ...prev, [activeField.id]: value }));

        // Advance to next step or commit layout completion state
        if (currentStep < fields.length - 1) {
            setCurrentStep(prev => prev + 1);
        } else {
            setIsCompleted(true);
        }
    };

    return (
        <div className="fixed inset-0 z-50 h-screen w-screen bg-chai-canvas text-chai-primary flex flex-col justify-between p-6 overflow-hidden font-sans">

            {/* Background Micro Geometry Grid */}
            <div className="absolute inset-0 pointer-events-none pattern-bg-grid z-0" />

            {/* Floating Control Utility Bar */}
            <header className="w-full max-w-4xl mx-auto flex items-center justify-between relative z-10 select-none">
                <div className="flex items-center gap-2.5 bg-chai-surface border border-chai-border px-3.5 py-1.5 rounded-full shadow-porcelain-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-chai-secondary truncate max-w-[180px]">
                        {formTitle}
                    </span>
                </div>
                <button
                    onClick={onExitViewer}
                    className="text-xs font-bold text-white bg-chai-primary px-3.5 py-2 rounded-xl hover:bg-black transition-colors cursor-pointer shadow-porcelain-sm"
                >
                    Close Preview ×
                </button>
            </header>

            {/* Primary Context View Deck */}
            <main className="w-full flex-grow flex items-center justify-center relative z-10 my-8">
                <div className="w-full max-w-2xl bg-chai-surface border border-chai-border shadow-porcelain-lg rounded-3xl p-8 sm:p-16 min-h-[360px] flex flex-col justify-between relative transition-all">

                    {!isCompleted && activeField ? (
                        <div className="space-y-6 my-auto animate-fadeIn text-left">
                            <div>
                                <span className="text-[10px] font-bold font-mono tracking-widest text-chai-amber block mb-2 uppercase">
                                    Step 0{currentStep + 1} of 0{fields.length}
                                </span>
                                <h3 className="text-xl sm:text-2xl font-bold tracking-tight leading-tight">
                                    {activeField.question}
                                </h3>
                            </div>

                            {/* Step-Driven Interactive Vector Field Nodes */}
                            <div className="w-full max-w-md pt-2">
                                {activeField.type === 'short_text' && (
                                    <input
                                        type="text"
                                        autoFocus
                                        placeholder={activeField.placeholder || 'Write your response parameter...'}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' && e.currentTarget.value.trim()) {
                                                handleCaptureAnswer(e.currentTarget.value);
                                                e.currentTarget.value = '';
                                            }
                                        }}
                                        className="w-full bg-transparent border-b-2 border-chai-border-active focus:border-chai-amber text-base sm:text-lg py-2 outline-none transition-colors placeholder:text-chai-muted font-medium"
                                    />
                                )}

                                {activeField.type === 'date' && (
                                    <input
                                        type="date"
                                        autoFocus
                                        onChange={(e) => {
                                            if (e.target.value) handleCaptureAnswer(e.target.value);
                                        }}
                                        className="px-4 py-3 border border-chai-border rounded-xl text-xs font-semibold outline-none bg-chai-input/40 focus:border-chai-amber text-chai-primary"
                                    />
                                )}

                                {activeField.type === 'rating' && (
                                    <div className="flex flex-wrap gap-2">
                                        {[1, 2, 3, 4, 5].map(num => (
                                            <button
                                                key={num}
                                                type="button"
                                                onClick={() => handleCaptureAnswer(`${num}/5`)}
                                                className="w-12 h-12 rounded-xl border border-chai-border bg-chai-surface hover:bg-chai-canvas font-mono font-bold text-xs text-chai-secondary hover:border-chai-amber hover:text-chai-amber transition-all flex items-center justify-center shadow-porcelain-sm cursor-pointer"
                                            >
                                                {num}
                                            </button>
                                        ))}
                                    </div>
                                )}

                                {activeField.type === 'single_select' && activeField.options && (
                                    <div className="space-y-2">
                                        {activeField.options.map((option, idx) => (
                                            <button
                                                key={idx}
                                                type="button"
                                                onClick={() => handleCaptureAnswer(option)}
                                                className="w-full text-left p-4 border border-chai-border bg-chai-input/30 hover:bg-chai-canvas hover:border-chai-amber rounded-xl text-xs font-semibold flex items-center gap-3 transition-all group shadow-porcelain-sm cursor-pointer"
                                            >
                                                <span className="w-5 h-5 rounded bg-chai-surface border border-chai-border group-hover:border-chai-amber font-mono font-bold text-[10px] text-chai-amber flex items-center justify-center transition-colors">
                                                    {String.fromCharCode(65 + idx)}
                                                </span>
                                                <span className="truncate text-chai-secondary group-hover:text-chai-primary">{option}</span>
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    ) : (
                        /* Immersive Success Splash Vector Screen */
                        <div className="my-auto text-center space-y-4 animate-fadeIn flex flex-col items-center justify-center">
                            <div className="w-12 h-12 rounded-full bg-chai-amber-tint/40 text-chai-amber border border-chai-amber/20 flex items-center justify-center text-lg font-bold shadow-porcelain-sm">
                                ✓
                            </div>
                            <h4 className="text-xl font-bold tracking-tight">Submission Finalized</h4>
                            <p className="text-xs text-chai-secondary max-w-sm leading-relaxed">
                                Your parameters were compiled cleanly and transmitted straight into the platform dashboard schema records index.
                            </p>
                        </div>
                    )}

                    {/* Action Navigation Stepper Row */}
                    {!isCompleted && (
                        <div className="w-full border-t border-chai-border pt-5 flex items-center justify-between shrink-0 mt-6 select-none">
                            <span className="text-[9px] font-mono font-bold uppercase text-chai-muted hidden sm:inline-block">
                                {activeField?.type === 'short_text' ? 'Press Enter ↵ to advance' : 'Selection triggers next step'}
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
                    )}

                </div>
            </main>

            {/* Lower Interactive Progress Indicator Bar */}
            <footer className="w-full max-w-2xl mx-auto select-none pt-2">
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