"use client";

import { useCreateForm } from "../../hooks/api/form";
import React, { useState } from 'react';

// Design tokens matching the premium porcelain minimalist style spec
const tokens = {
    bgCanvas: "bg-[#F9F6F0]",
    bgSurface: "bg-[#FFFFFF]",
    bgInput: "bg-[#F3EFE9]/60",
    bgSubtle: "bg-[#F0EAE1]",
    textPrimary: "text-[#2B2724]",
    textSecondary: "text-[#706961]",
    textMuted: "text-[#A39B92]",
    borderSubtle: "border-[#EFEAE2]",
    borderInteractive: "border-[#E5DEC9] focus:border-[#A76D5B]",
    accentClay: "bg-[#A76D5B] hover:bg-[#915B4C] text-white",
    accentFocus: "focus:ring-4 focus:ring-[#A76D5B]/10",
    gridOverlay: "rgba(167, 109, 91, 0.02)"
};

// Map database ENUM types for local state rendering safety
type FormStatus = 'draft' | 'published' | 'unpublished' | 'archived' | 'deleted';
type FormVisibility = 'public' | 'unlisted';
type FieldType = 'short_text' | 'long_text' | 'email' | 'number' | 'single_select' | 'multi_select' | 'checkbox' | 'rating' | 'date';

interface FormFieldState {
    id: string; // Temporarily managed via localized random string before DB conversion
    label: string;
    slug: string;
    placeholder: string;
    description: string;
    is_required: boolean;
    field_type: FieldType;
    index: number;
}

// 1. Emulated Custom tRPC Mutation Hook
// const useCreateForm = () => {
//     const [isLoading, setIsLoading] = useState(false);

//     const createFormAsync = async (payload: {
//         form: { title: string; description: string; visibility: FormVisibility; status: FormStatus };
//         fields: Omit<FormFieldState, 'id'>[];
//     }) => {
//         setIsLoading(true);
//         return new Promise((resolve) => {
//             setTimeout(() => {
//                 setIsLoading(false);
//                 console.log("🚀 Payload Dispatched Natively to tRPC Mutation Layer:", payload);
//                 resolve({ success: true, formId: "mock-uuid-db-return" });
//             }, 1000);
//         });
//     };

//     return { createFormAsync, isLoading };
// };

export default function FormBuilderWorkspace() {
    const { createFormAsync, isPending: isLoading } = useCreateForm();

    // Root Form Identity Layout States
    const [title, setTitle] = useState('New Dynamic Feedback Loop');
    const [description, setDescription] = useState('Gather customer satisfaction data natively across production endpoints.');
    const [visibility, setVisibility] = useState<FormVisibility>('unlisted');
    const [status, setStatus] = useState<FormStatus>('draft');

    // Dynamic Sub-Field Array Tracking State
    const [fields, setFields] = useState<FormFieldState[]>([
        {
            id: 'initial-1',
            label: 'Respondent Full Name',
            slug: 'respondent_full_name',
            placeholder: 'John Doe',
            description: 'Capture clean identity configurations.',
            is_required: true,
            field_type: 'short_text',
            index: 1.0,
        }
    ]);

    // Method handlers to update dynamic collection properties
    const addNewField = (type: FieldType) => {
        const nextIndex = fields.length > 0 ? Math.max(...fields.map(f => f.index)) + 1.0 : 1.0;
        const generatedSlug = `field_slug_${Math.random().toString(36).substring(4, 8)}`;

        const newField: FormFieldState = {
            id: Math.random().toString(),
            label: `Untitled ${type.replace('_', ' ')}`,
            slug: generatedSlug,
            placeholder: '',
            description: '',
            is_required: false,
            field_type: type,
            index: nextIndex
        };
        setFields([...fields, newField]);
    };

    const updateFieldProperty = (id: string, key: keyof FormFieldState, value: any) => {
        setFields(fields.map(field => field.id === id ? { ...field, [key]: value } : field));
    };

    const deleteField = (id: string) => {
        setFields(fields.filter(field => field.id !== id));
    };

    const handleSaveWorkspace = async () => {
        // Structural mapping processing to match database schema conventions cleanly
        const exactPayload = {
            form: { title, description, visibility, status },
            // fields: fields.map(({ label, slug, description, placeholder, is_required, field_type, index }) => ({
            //     label,
            //     slug: slug || `slug_${Math.random().toString(36).substring(5)}`,
            //     description,
            //     placeholder,
            //     is_required,
            //     field_type,
            //     index
            // }))
        };

        await createFormAsync(exactPayload.form);
        alert("Check console logging monitor frame to evaluate database relational map compilation payload!");
    };

    return (
        <div className={`min-h-screen relative font-sans antialiased ${tokens.bgCanvas} ${tokens.textPrimary}`}>

            {/* Structural Geometry Underlay Grid Matrix */}
            <div className="absolute inset-0 pointer-events-none z-0" style={{ backgroundImage: `linear-gradient(${tokens.gridOverlay} 1px, transparent 1px), linear-gradient(90deg, ${tokens.gridOverlay} 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />

            {/* Persistent System Header Control Row */}
            <nav className={`sticky top-0 z-40 border-b backdrop-blur-md bg-[#FFFFFF]/80 ${tokens.borderSubtle} px-6 h-16 flex items-center justify-between`}>
                <div className="flex items-center gap-3">
                    <span className="text-base">☕</span>
                    <div className="flex flex-col">
                        <span className="text-xs font-bold tracking-tight">ChaiForms Workspace Engine</span>
                        <span className="text-[10px] text-[#A39B92] font-mono">Drizzle ORM Model Pipeline Loaded</span>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value as FormStatus)}
                        className={`text-xs font-medium px-2.5 py-1.5 rounded-lg bg-white border ${tokens.borderInteractive}`}
                    >
                        <option value="draft">📁 Draft State</option>
                        <option value="published">🟢 Published</option>
                        <option value="unpublished">🟡 Unpublished</option>
                        <option value="archived">🔒 Archived</option>
                    </select>

                    <button
                        onClick={handleSaveWorkspace}
                        disabled={isLoading}
                        className={`text-xs font-semibold py-2 px-4 rounded-lg transition-all shadow-sm ${tokens.accentClay} ${tokens.accentFocus} disabled:opacity-40`}
                    >
                        {isLoading ? "Persisting to Core DB..." : "Commit Form Schema"}
                    </button>
                </div>
            </nav>

            {/* Two Column Interactive Architecture */}
            <main className="relative z-10 max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">

                {/* Left Control Panel: Form Meta Configuration Parameters */}
                <section className="lg:col-span-4 space-y-6">
                    <div className={`bg-white p-6 rounded-xl border shadow-sm ${tokens.borderSubtle}`}>
                        <h3 className="text-xs font-bold uppercase tracking-wider text-[#A76D5B] mb-4">Form Parameter Config</h3>

                        <div className="space-y-4">
                            <div className="flex flex-col gap-1.5">
                                <label className="text-[11px] font-medium opacity-80">Form Title</label>
                                <input
                                    type="text" value={title} onChange={(e) => setTitle(e.target.value)}
                                    className={`w-full text-xs px-3 py-2 rounded-lg outline-none transition-all border ${tokens.bgInput} ${tokens.borderInteractive}`}
                                />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label className="text-[11px] font-medium opacity-80">Workspace Description</label>
                                <textarea
                                    rows={3} value={description} onChange={(e) => setDescription(e.target.value)}
                                    className={`w-full text-xs px-3 py-2 rounded-lg outline-none transition-all border resize-none ${tokens.bgInput} ${tokens.borderInteractive}`}
                                />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label className="text-[11px] font-medium opacity-80">Visibility Scope</label>
                                <div className="grid grid-cols-2 gap-2">
                                    {(['unlisted', 'public'] as FormVisibility[]).map((v) => (
                                        <button
                                            key={v} type="button" onClick={() => setVisibility(v)}
                                            className={`text-xs py-2 rounded-lg border font-medium capitalize transition-all
                        ${visibility === v ? 'border-[#A76D5B] bg-[#F9F6F0] font-semibold' : 'border-[#E5DEC9] bg-white text-[#706961]'}`}
                                        >
                                            {v}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Quick Add Component Toolkit Box */}
                    <div className={`bg-white p-5 rounded-xl border shadow-sm ${tokens.borderSubtle}`}>
                        <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#706961] mb-3">Add Core Fields</h4>
                        <div className="grid grid-cols-2 gap-1.5 text-xs">
                            {[
                                { type: 'short_text', icon: '📝', label: 'Short Text' },
                                { type: 'long_text', icon: '📄', label: 'Long Text' },
                                { type: 'email', icon: '✉️', label: 'Email Field' },
                                { type: 'number', icon: '🔢', label: 'Number Data' },
                                { type: 'single_select', icon: '🔘', label: 'Single Pick' },
                                { type: 'checkbox', icon: '☑️', label: 'Checkbox Bool' },
                                { type: 'date', icon: '📅', label: 'Date Object' }
                            ].map((item) => (
                                <button
                                    key={item.type}
                                    type="button"
                                    onClick={() => addNewField(item.type as FieldType)}
                                    className="flex items-center gap-2 p-2 border border-[#EFEAE2] rounded-lg hover:bg-[#F3EFE9]/50 transition-colors text-left"
                                >
                                    <span>{item.icon}</span>
                                    <span className="font-medium text-[11px]">{item.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Right Active Workspace Canvas Area: Relational Fields Sequencer */}
                <section className="lg:col-span-8 space-y-4">
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#706961] tracking-wide uppercase">Active Field Schema Elements ({fields.length})</span>
                        <span className="text-[10px] font-mono bg-[#EBDCD7] text-[#A76D5B] px-2 py-0.5 rounded font-semibold">CONSTRAINT: UNIQUE("form_id", "index")</span>
                    </div>

                    {fields.length === 0 ? (
                        <div className={`border border-dashed border-[#E5DEC9] rounded-xl p-12 text-center text-xs ${tokens.textMuted} bg-white/50 backdrop-blur-sm`}>
                            No configuration schema elements attached yet. Select components from the toolkit panel to map field structures dynamically.
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {fields.map((field, arrIdx) => (
                                <div
                                    key={field.id}
                                    className={`bg-white p-5 rounded-xl border shadow-sm transition-all relative group ${tokens.borderSubtle} hover:border-[#E5DEC9]`}
                                >
                                    {/* Structural Card Accent Label Indicator */}
                                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#A76D5B]/20 group-hover:bg-[#A76D5B] transition-colors rounded-l-xl" />

                                    {/* Operational Controls Top Row */}
                                    <div className="flex flex-wrap items-center justify-between gap-4 mb-4 text-xs">
                                        <div className="flex items-center gap-2">
                                            <span className="font-mono text-[10px] bg-[#F3EFE9] text-[#706961] px-2 py-0.5 rounded font-bold">
                                                IDX: {field.index.toFixed(1)}
                                            </span>
                                            <span className="font-semibold text-xs capitalize text-[#2B2724] bg-[#EBDCD7]/30 px-2 py-0.5 rounded">
                                                ⚙️ {field.field_type.replace('_', ' ')}
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-4">
                                            <label className="flex items-center gap-1.5 cursor-pointer text-[11px] font-medium text-[#706961]">
                                                <input
                                                    type="checkbox" checked={field.is_required} onChange={(e) => updateFieldProperty(field.id, 'is_required', e.target.checked)}
                                                    className="rounded border-[#E5DEC9] text-[#A76D5B] focus:ring-[#A76D5B]/20"
                                                />
                                                <span>Required Field</span>
                                            </label>

                                            <button
                                                type="button" onClick={() => deleteField(field.id)}
                                                className="text-[11px] text-red-700 hover:underline font-medium opacity-60 hover:opacity-100 transition-opacity"
                                            >
                                                Remove Element
                                            </button>
                                        </div>
                                    </div>

                                    {/* Primary Configuration Mapping Data Grid */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        <div className="flex flex-col gap-1">
                                            <label className="text-[10px] font-bold uppercase tracking-wider text-[#A39B92]">DB Column Label</label>
                                            <input
                                                type="text" value={field.label} onChange={(e) => updateFieldProperty(field.id, 'label', e.target.value)}
                                                placeholder="Define external input title label descriptor..."
                                                className={`w-full text-xs px-3 py-2 rounded-lg outline-none border bg-[#FAFAFA] ${tokens.borderInteractive}`}
                                            />
                                        </div>

                                        <div className="flex flex-col gap-1">
                                            <label className="text-[10px] font-bold uppercase tracking-wider text-[#A39B92]">Field Unique Slug</label>
                                            <input
                                                type="text" value={field.slug} onChange={(e) => updateFieldProperty(field.id, 'slug', e.target.value)}
                                                placeholder="respondent_meta_slug_mapping"
                                                className="w-full text-xs px-3 py-2 rounded-lg outline-none border bg-[#FAFAFA] border-[#E5DEC9] font-mono text-emerald-800 focus:border-[#A76D5B]"
                                            />
                                        </div>

                                        <div className="flex flex-col gap-1 md:col-span-2">
                                            <label className="text-[10px] font-bold uppercase tracking-wider text-[#A39B92]">Placeholder String Context</label>
                                            <input
                                                type="text" value={field.placeholder} onChange={(e) => updateFieldProperty(field.id, 'placeholder', e.target.value)}
                                                placeholder="Provide standard hint contexts for end users typing..."
                                                className={`w-full text-xs px-3 py-2 rounded-lg outline-none border bg-[#FAFAFA] ${tokens.borderInteractive}`}
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

            </main>
        </div>
    );
}