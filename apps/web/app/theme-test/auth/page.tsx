"use client";

import React, { useState } from 'react';

export default function AuthPage({
    onAuthSuccess,
    onBackToLanding
}: {
    onAuthSuccess: () => void;
    onBackToLanding: () => void;
}) {
    const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
    const [method, setMethod] = useState<'magic_link' | 'password'>('magic_link');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate instantaneous authentication handshake
        onAuthSuccess();
    };

    return (
        <div className="min-h-screen w-full bg-chai-canvas text-chai-primary transition-colors duration-300 relative flex flex-col justify-between p-6">

            {/* Background Graphic Grid */}
            <div className="absolute inset-0 pointer-events-none pattern-bg-grid z-0" />

            {/* Top Navigation Row */}
            <header className="w-full max-w-7xl mx-auto flex items-center justify-between relative z-10 select-none">
                <button
                    type="button"
                    onClick={onBackToLanding}
                    className="flex items-center gap-2 text-xs font-semibold text-chai-secondary hover:text-chai-primary transition-colors cursor-pointer"
                >
                    ← Back to Overview
                </button>
                <span className="text-sm font-bold tracking-tight">☕ ChaiForms</span>
            </header>

            {/* Main Centered Auth Card Frame */}
            <main className="w-full flex-grow flex items-center justify-center relative z-10 my-12">
                <div className="w-full max-w-md bg-chai-surface border border-chai-border shadow-porcelain-lg rounded-2xl p-8 sm:p-10 space-y-6 text-left">

                    {/* Header Typography Group */}
                    <div className="space-y-1">
                        <h1 className="text-xl font-bold tracking-tight text-chai-primary">
                            {authMode === 'login' ? 'Welcome back to the Studio' : 'Create your Creator Workspace'}
                        </h1>
                        <p className="text-xs text-chai-secondary">
                            {authMode === 'login'
                                ? 'Access your analytics pipelines and active form models.'
                                : 'Start designing clean, high-conversion collection experiences.'}
                        </p>
                    </div>

                    {/* Authentication Method Selector Tabs */}
                    <div className="grid grid-cols-2 p-1 bg-chai-input border border-chai-border rounded-xl text-xs font-semibold">
                        <button
                            type="button"
                            onClick={() => setMethod('magic_link')}
                            className={`py-2 rounded-lg transition-all cursor-pointer ${method === 'magic_link' ? 'bg-chai-surface text-chai-primary shadow-porcelain-sm' : 'text-chai-muted hover:text-chai-secondary'}`}
                        >
                            ✨ Magic Link
                        </button>
                        <button
                            type="button"
                            onClick={() => setMethod('password')}
                            className={`py-2 rounded-lg transition-all cursor-pointer ${method === 'password' ? 'bg-chai-surface text-chai-primary shadow-porcelain-sm' : 'text-chai-muted hover:text-chai-secondary'}`}
                        >
                            🔑 Password
                        </button>
                    </div>

                    {/* Interactive Form Core Container */}
                    <form onSubmit={handleSubmit} className="space-y-4">

                        <div className="space-y-1.5">
                            <label className="text-[11px] font-bold uppercase tracking-wider text-chai-secondary block">
                                Workspace Email Address
                            </label>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="name@workspace.io"
                                className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-chai-input/50 border border-chai-border focus:border-chai-amber outline-none transition-all placeholder:text-chai-muted font-medium text-chai-primary"
                            />
                        </div>

                        {method === 'password' && (
                            <div className="space-y-1.5 animate-fadeIn">
                                <div className="flex items-center justify-between">
                                    <label className="text-[11px] font-bold uppercase tracking-wider text-chai-secondary block">
                                        Password
                                    </label>
                                    {authMode === 'login' && (
                                        <button type="button" className="text-[10px] text-chai-amber font-semibold hover:underline">
                                            Forgot?
                                        </button>
                                    )}
                                </div>
                                <input
                                    type="password"
                                    required={method === 'password'}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••••••"
                                    className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-chai-input/50 border border-chai-border focus:border-chai-amber outline-none transition-all placeholder:text-chai-muted font-medium text-chai-primary"
                                />
                            </div>
                        )}

                        <button
                            type="submit"
                            className="w-full py-3 px-4 text-xs font-bold bg-chai-amber hover:bg-chai-amber-hover text-white rounded-xl shadow-porcelain-md transition-all mt-2 cursor-pointer"
                        >
                            {method === 'magic_link'
                                ? 'Send Secure Access Key →'
                                : authMode === 'login' ? 'Sign In to Dashboard' : 'Initialize Account Blueprint'}
                        </button>
                    </form>

                    {/* Toggle View Footer Context */}
                    <div className="pt-4 border-t border-chai-border text-center text-xs">
                        {authMode === 'login' ? (
                            <span className="text-chai-secondary">
                                New to the community?{' '}
                                <button type="button" onClick={() => setAuthMode('register')} className="text-chai-amber font-bold hover:underline cursor-pointer">
                                    Create a Workspace
                                </button>
                            </span>
                        ) : (
                            <span className="text-chai-secondary">
                                Already registered?{' '}
                                <button type="button" onClick={() => setAuthMode('login')} className="text-chai-amber font-bold hover:underline cursor-pointer">
                                    Sign In Natively
                                </button>
                            </span>
                        )}
                    </div>

                </div>
            </main>

            {/* Minimal Footer Stamp */}
            <footer className="w-full text-center text-[10px] text-chai-muted font-mono select-none">
                Protected via end-to-end relational data encryption loops.
            </footer>

        </div>
    );
}