import React from 'react';

export default function LandingPage({ 
  onNavigateToAuth, 
  isDark, 
  onToggleTheme 
}: { 
  onNavigateToAuth: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
}) {
  return (
    <div className="min-h-screen w-full bg-chai-canvas text-chai-primary transition-colors duration-300 relative overflow-x-hidden flex flex-col justify-between">
      
      {/* Subtle Geometric Background Asset */}
      <div className="absolute inset-0 pointer-events-none pattern-bg-grid z-0" />

      {/* 1. Clean Navigation Bar */}
      <nav className="w-full max-w-7xl mx-auto px-6 h-20 flex items-center justify-between relative z-10 select-none">
        <div className="flex items-center gap-2">
          <span className="text-xl">☕</span>
          <span className="font-bold text-sm tracking-tight">ChaiForms</span>
        </div>

        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={onToggleTheme}
            className="text-xs font-semibold text-chai-secondary hover:text-chai-primary transition-colors cursor-pointer"
          >
            {isDark ? '☀️ Light' : '🌙 Dark'}
          </button>
          <button
            type="button"
            onClick={onNavigateToAuth}
            className="text-xs font-bold text-chai-amber hover:underline cursor-pointer"
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={onNavigateToAuth}
            className="text-xs font-semibold px-4 py-2.5 bg-chai-surface border border-chai-border text-chai-primary hover:bg-chai-input rounded-xl shadow-porcelain-sm transition-all cursor-pointer"
          >
            Start Free
          </button>
        </div>
      </nav>

      {/* 2. Hero Section: Focused entirely on High Completion Rates */}
      <main className="w-full max-w-7xl mx-auto px-6 pt-12 pb-24 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center flex-grow">
        
        {/* Left Side: The Actual Human Problem & Value */}
        <section className="lg:col-span-6 space-y-6 text-left lg:pr-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-chai-amber-tint/40 border border-chai-amber/20 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-chai-amber" />
            <span className="text-[10px] font-mono tracking-widest uppercase font-bold text-chai-amber">Stop Losing Leads</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-chai-primary">
            Forms your audience actually <span className="text-chai-amber">wants to finish</span>.
          </h1>

          <p className="text-sm sm:text-base text-chai-secondary max-w-xl leading-relaxed">
            Most people drop out of surveys because they feel cluttered and clinical. ChaiForms transforms boring questionnaires into fluid, single-step interactive rituals that double your completion rates.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onNavigateToAuth}
              className="px-6 py-3.5 text-xs font-bold bg-chai-amber hover:bg-chai-amber-hover text-white rounded-xl shadow-porcelain-md transition-all cursor-pointer"
            >
              Create a High-Converting Form
            </button>
          </div>
        </section>

        {/* Right Side: Immersive, Calm Form Interface (The End-User Experience) */}
        <section className="lg:col-span-6 relative flex justify-center lg:justify-end">
          <div className="w-full max-w-md bg-chai-surface border border-chai-border shadow-porcelain-lg rounded-2xl p-8 sm:p-10 text-left space-y-8">
            
            <div className="space-y-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-chai-amber">Question 1 of 3</span>
              <h3 className="text-xl font-bold tracking-tight text-chai-primary leading-snug">
                What is holding you back from launching your new creative project?
              </h3>
            </div>

            {/* Beautiful, premium interactive inputs */}
            <div className="space-y-2.5">
              {[
                'Clunky, ugly software choices',
                'Lack of clean data to track my audience',
                'Time-consuming configuration setups'
              ].map((option, idx) => (
                <button 
                  key={idx}
                  type="button"
                  onClick={onNavigateToAuth}
                  className={`w-full p-4 text-xs font-semibold border rounded-xl flex items-center justify-between transition-all text-left group cursor-pointer
                    ${idx === 0 ? 'border-chai-amber bg-chai-amber-tint/10 text-chai-primary' : 'border-chai-border bg-chai-canvas/50 text-chai-secondary hover:border-chai-border-active'}`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-bold font-mono border transition-colors
                      ${idx === 0 ? 'bg-chai-amber text-white border-transparent' : 'bg-chai-surface text-chai-muted border-chai-border group-hover:border-chai-amber'}`}>
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{option}</span>
                  </div>
                  {idx === 0 && <span className="text-[#A76D5B] text-xs">✓</span>}
                </button>
              ))}
            </div>

            <div className="pt-2 border-t border-chai-border flex justify-between items-center text-[10px] text-chai-muted font-mono font-semibold">
              <span>Press ↵ to continue seamlessly</span>
              <span className="text-chai-secondary">33% Completed</span>
            </div>

          </div>
        </section>
      </main>

      {/* 3. Real Real-world Value Outcomes (Bento Layout) */}
      <section className="w-full bg-chai-surface border-t border-chai-border py-16 relative z-10 select-none">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          
          <div className="max-w-xl text-left space-y-1">
            <span className="text-xs font-bold font-mono uppercase tracking-widest text-chai-amber">Why Creators Change Outlets</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Built to drive action, not drop-offs.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {[
              { icon: '✨', title: 'Flawless Form Rituals', desc: 'Beautiful font weight systems and isolated question steps give users zero friction, prompting clean, honest submissions.' },
              { icon: '⚡', title: 'Collect Answers Instantly', desc: 'No loading spinners, broken layouts, or input delays. View incoming customer leads and insights the second they submit.' },
              { icon: '📈', title: 'Uncover Audience Bottlenecks', desc: 'See exactly where users stop reading or step away from your questionnaire so you can perfect your conversion pipeline.' }
            ].map((benefit, bIdx) => (
              <div key={bIdx} className="p-6 border border-chai-border bg-chai-canvas/20 rounded-2xl space-y-3 shadow-porcelain-sm">
                <div className="text-lg bg-chai-surface w-10 h-10 border border-chai-border rounded-xl flex items-center justify-center shadow-porcelain-sm">{benefit.icon}</div>
                <h3 className="text-sm font-bold tracking-tight text-chai-primary pt-1">{benefit.title}</h3>
                <p className="text-xs text-chai-secondary leading-relaxed">{benefit.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}