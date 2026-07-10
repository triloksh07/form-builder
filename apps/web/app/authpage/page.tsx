"use client";
import React, { useState } from 'react';
import { useSignUp, useSignIn } from '~/hooks/api/auth';
// import { trpc } from '~/trpc/client';
import { z } from "zod";

// Simply modify these Tailwind classes to change the entire look instantly
const theme = {
    // Light / Cream minimalist setup
    bgPage: "bg-[#F9F6F0]",               // Warm porcelain/cream canvas
    bgGrid: "rgba(139, 92, 26, 0.03)",    // Ultra-faint warm grid line overlay
    bgCard: "bg-[#FFFFFF]/80 backdrop-blur-md border border-[#EFEAE2]",
    textPrimary: "text-[#2B2724]",        // Deep charcoal (softer than pure black)
    textSecondary: "text-[#706961]",      // Muted earth-gray for labels/descriptions
    inputBg: "bg-[#F3EFE9]/50",
    inputBorder: "border-[#E5DEC9] focus:border-[#8B5A2B] focus:ring-[#8B5A2B]/10",

    // The Accent Color (Change this one line to swap out the clay brown)
    btnAccent: "bg-[#A76D5B] hover:bg-[#915B4C] text-white shadow-sm",
};

// Zod schemas
// const signUpSchema = z.object({
//     firstName: z.string().min(1, "First name is required"),
//     lastName: z.string().optional().nullable(),
//     email: z.email("Invalid email"),
//     password: z.string().min(8, "Password must be at least 8 characters"),
// });

// const signInSchema = z.object({
//     email: z.string().email("Invalid email"),
//     password: z.string().min(8, "Password must be at least 8 characters"),
// });

const signUpSchema = z.object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().optional().nullable(),
    email: z.email("Invalid email"),
    password: z.string().min(1),
});

const signInSchema = z.object({
    email: z.email("Invalid email"),
    password: z.string().min(1),
});

export default function AuthPage() {
    const [isSignUp, setIsSignUp] = useState(true);

    const { createUserWithEmailAndPasswordAsync } = useSignUp();
    const { signInUserWithEmailAndPasswordAsync } = useSignIn();

    // Form states (ready to bind with Zod / tRPC mutations)
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const resetForm = () => {
        setFormData({ firstName: "", lastName: "", email: "", password: "" });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setSuccess(null);

        try {
            setLoading(true);

            if (isSignUp) {
                // Validate with Zod
                const payload = signUpSchema.parse(formData);

                const result = await createUserWithEmailAndPasswordAsync(payload);
                setSuccess("Account created successfully!");
                console.log("Sign-up result:", result);
            } else {
                const payload = signInSchema.parse({
                    email: formData.email,
                    password: formData.password,
                });

                const result = await signInUserWithEmailAndPasswordAsync(payload);
                setSuccess("Signed in successfully!");
                console.log("Sign-in result:", result);
            }

            resetForm();
        }
        catch (err) {
            if (err instanceof z.ZodError) {
                const tree = z.treeifyError(err);
                const messages = Object.values(tree.errors).flat();
                setError(messages.join(", "));
            } else {
                setError("Unexpected error occurred");
            }
        }
        // catch (err: any) {
        //     if (err instanceof z.ZodError) {
        //         // Zod validation errors
        //         setError(err.message);
        //         // setError(err.errors.map(e => e.message).join(", "));
        //     } else {
        //         // API/network errors
        //         setError(err.message || "Unexpected error occurred");
        //     }
        //     console.error("Auth error:", err);
        // }

        finally {
            setLoading(false);
        }
    };

    return (
        <div className={`relative min-h-screen w-full flex flex-col justify-between p-6 md:p-12 font-sans ${theme.bgPage} ${theme.textPrimary} overflow-hidden`}>

            {/* Decent, faint background grid layout */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    backgroundImage: `linear-gradient(${theme.bgGrid} 1px, transparent 1px), linear-gradient(90deg, ${theme.bgGrid} 1px, transparent 1px)`,
                    backgroundSize: '40px 40px',
                }}
            />

            {/* Top Navigation / Header */}
            <header className="relative z-10 flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-[#A76D5B]/20 flex items-center justify-center">
                    <span className="text-xs font-bold text-[#A76D5B]">☕</span>
                </div>
                <span className="font-semibold tracking-tight text-lg">ChaiForms</span>
            </header>

            {/* Main Grid Content */}
            <main className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-auto max-w-7xl w-full mx-auto">

                {/* Left Side: Dynamic Value Proposition */}
                <div className="lg:col-span-5 flex flex-col gap-6">
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
                        {isSignUp ? "Build forms that matter. In minutes." : "Welcome back to ChaiForms."}
                    </h1>
                    <p className={theme.textSecondary}>
                        Simple, decent, and mesmerizing data collection designed strictly for scalable SaaS systems.
                    </p>

                    {/* Quick core features checklist */}
                    <div className="mt-4 flex flex-col gap-4 text-sm">
                        <div className="flex gap-3">
                            <span className="text-[#A76D5B]">✔</span>
                            <div>
                                <strong className="block font-medium">Typeform-style UX</strong>
                                <span className={theme.textSecondary}>Keep respondents fully engaged without visual fatigue.</span>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <span className="text-[#A76D5B]">✔</span>
                            <div>
                                <strong className="block font-medium">Scalable Response Ingestion</strong>
                                <span className={theme.textSecondary}>Zero login required for end-users submission flows.</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side: Simple Auth Card */}
                <div className="lg:col-span-7 flex justify-center lg:justify-end">
                    <div className={`w-full max-w-xl p-8 md:p-10 rounded-2xl shadow-xl transition-all duration-300 ${theme.bgCard}`}>

                        {/* Social Auth Providers */}
                        <p className={`text-xs text-center uppercase tracking-wider font-semibold mb-4 ${theme.textSecondary}`}>
                            {isSignUp ? "Register with" : "Sign In with"}
                        </p>
                        <div className="grid grid-cols-2 gap-3 mb-6">
                            {['Google', 'GitHub'].map((provider) => (
                                <button
                                    key={provider}
                                    type="button"
                                    className="flex items-center justify-center py-2.5 px-4 text-xs font-medium border border-[#EFEAE2] hover:bg-[#F3EFE9]/40 rounded-lg transition-colors"
                                >
                                    {provider}
                                </button>
                            ))}
                        </div>

                        <div className="relative flex py-2 items-center mb-6">
                            <div className="flex-grow border-t border-[#EFEAE2]"></div>
                            <span className={`flex-shrink mx-4 text-xs ${theme.textSecondary}`}>Or</span>
                            <div className="flex-grow border-t border-[#EFEAE2]"></div>
                        </div>

                        {/* Main Native Form */}
                        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

                            {isSignUp && (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="flex flex-col gap-1.5">
                                        <label className="text-xs font-medium opacity-80">Full Name</label>
                                        <input
                                            type="text" name="firstName" value={formData.firstName} onChange={handleChange} required
                                            className={`w-full text-sm px-3 py-2.5 rounded-lg outline-none transition-all border ${theme.inputBg} ${theme.inputBorder}`}
                                        />
                                    </div>
                                    <div className="flex flex-col gap-1.5">
                                        <label className="text-xs font-medium opacity-80">Last Name</label>
                                        <input
                                            type="text" name="lastName" value={formData.lastName} onChange={handleChange}
                                            className={`w-full text-sm px-3 py-2.5 rounded-lg outline-none transition-all border ${theme.inputBg} ${theme.inputBorder}`}
                                        />
                                    </div>
                                </div>
                            )}

                            <div className="flex flex-col gap-1.5">
                                <label className="text-xs font-medium opacity-80">Email Address</label>
                                <input
                                    type="email" name="email" value={formData.email} onChange={handleChange} required
                                    className={`w-full text-sm px-3 py-2.5 rounded-lg outline-none transition-all border ${theme.inputBg} ${theme.inputBorder}`}
                                />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <div className="flex justify-between items-center">
                                    <label className="text-xs font-medium opacity-80">Password</label>
                                    {!isSignUp && <a href="#" className="text-xs hover:underline text-[#A76D5B]">Forgot password?</a>}
                                </div>
                                <input
                                    type="password" name="password" value={formData.password} onChange={handleChange} required
                                    className={`w-full text-sm px-3 py-2.5 rounded-lg outline-none transition-all border ${theme.inputBg} ${theme.inputBorder}`}
                                />
                            </div>

                            {/* Submit CTA */}
                            <button
                                type="submit"
                                disabled={loading}
                                className={`w-full font-medium text-sm py-3 px-4 rounded-lg mt-2 transition-colors duration-200 ${theme.btnAccent}`}
                            >
                                {loading ? "Processing..." : isSignUp ? "Sign Up" : "Sign In"}
                            </button>
                            {error && <p style={{ color: "red" }}>{error}</p>}
                            {success && <p style={{ color: "green" }}>{success}</p>}
                        </form>

                        {/* Toggle State Footer */}
                        <div className="mt-6 text-center text-sm">
                            <span className={theme.textSecondary}>
                                {isSignUp ? "Already have an account? " : "New to ChaiForms? "}
                            </span>
                            <button
                                onClick={() => setIsSignUp(!isSignUp)}
                                className="font-medium hover:underline text-[#A76D5B]"
                            >
                                {isSignUp ? "Login" : "Create an account"}
                            </button>
                        </div>

                    </div>
                </div>
            </main>

            {/* Footer Meta Details */}
            <footer className={`relative z-10 flex flex-wrap gap-6 text-xs mt-8 ${theme.textSecondary}`}>
                <a href="#" className="hover:underline">Terms of Service</a>
                <a href="#" className="hover:underline">Privacy Policy</a>
                <a href="#" className="hover:underline">Docs</a>
                <a href="#" className="hover:underline">Help</a>
            </footer>
        </div>
    );
}