
import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import Settings from './components/Settings';
import { Activity, Sun, Moon } from 'lucide-react';
import { cn } from './lib/utils';

const App: React.FC = () => {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <div className={cn(
      "min-h-screen w-full transition-colors duration-500",
      theme === 'dark' ? "bg-black text-white/90" : "bg-neutral-50 text-neutral-900"
    )}>
      {/* Subtle Background Accent */}
      <div className={cn(
        "fixed inset-0 pointer-events-none",
        theme === 'dark' 
          ? "bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.03)_0%,transparent_50%)]" 
          : "bg-[radial-gradient(circle_at_50%_0%,rgba(0,0,0,0.02)_0%,transparent_50%)]"
      )} />
      
      {/* Minimal Header */}
      <nav className={cn(
        "sticky top-0 z-50 border-b backdrop-blur-md px-6 py-4 transition-colors duration-500",
        theme === 'dark' 
          ? "border-white/[0.03] bg-black/60" 
          : "border-neutral-200 bg-white/70"
      )}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className={cn(
              "w-7 h-7 rounded flex items-center justify-center transition-colors duration-500",
              theme === 'dark' ? "bg-white text-black" : "bg-neutral-900 text-white"
            )}>
              <Activity className="w-4 h-4 stroke-[3]" />
            </div>
            <span className="font-bold text-sm tracking-tight pt-0.5">NOSH <span className={theme === 'dark' ? "text-white/40" : "text-neutral-400"}>AI</span></span>
          </div>
          
          <div className="flex items-center gap-6">
            <button 
              onClick={toggleTheme}
              className={cn(
                "p-2 rounded-full border transition-all duration-300 transform hover:scale-110",
                theme === 'dark' 
                  ? "bg-white/5 border-white/10 text-white/60 hover:text-white" 
                  : "bg-neutral-100 border-neutral-200 text-neutral-500 hover:text-neutral-900"
              )}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <div className="flex items-center gap-2">
              <div className="w-1 h-1 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)] animate-pulse" />
              <span className={cn(
                "text-[10px] font-medium tracking-widest uppercase pt-0.5 transition-colors duration-500",
                theme === 'dark' ? "text-white/40" : "text-neutral-400"
              )}>System is Running</span>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-12 space-y-24">
        <section id="stats" className="animate-in">
          <Dashboard theme={theme} />
        </section>

        <section id="how-it-works" className={cn(
          "pt-12 border-t transition-colors duration-500",
          theme === 'dark' ? "border-white/[0.03]" : "border-neutral-200"
        )}>
          <Settings theme={theme} />
        </section>
      </main>

      <footer className={cn(
        "border-t py-12 px-6 transition-colors duration-500",
        theme === 'dark' ? "border-white/[0.03] bg-neutral-950/30" : "border-neutral-200 bg-neutral-100/50"
      )}>
        <div className={cn(
          "max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 transition-opacity",
          theme === 'dark' ? "opacity-30" : "opacity-50"
        )}>
          <p className="text-[10px] uppercase tracking-[0.2em]">© 2026 NOSH AI. Simple Auto Tracking.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
