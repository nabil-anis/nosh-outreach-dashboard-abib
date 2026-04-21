
import React from 'react';
import { 
  Database, 
  Workflow, 
  Server, 
  Mail, 
  Cpu, 
  CheckCircle2 
} from 'lucide-react';
import { cn } from '../lib/utils';

interface SettingsProps {
  theme?: 'dark' | 'light';
}

const Settings: React.FC<SettingsProps> = ({ theme = 'dark' }) => {
  return (
    <div className="animate-in pt-12">
      <div className="flex flex-col lg:flex-row gap-24 items-start">
        
        {/* Platform Overview */}
        <div className="flex-1 space-y-8">
           <div className="space-y-4">
             <h3 className={cn(
               "text-3xl font-medium tracking-tight underline transition-colors duration-500 underline-offset-8",
               theme === 'dark' ? "text-white/90 decoration-white/10" : "text-neutral-800 decoration-neutral-200"
             )}>How it <span className="opacity-40">works</span></h3>
             <p className={cn(
               "leading-relaxed text-sm font-medium max-w-lg transition-colors duration-500",
               theme === 'dark' ? "text-white/40" : "text-neutral-500"
             )}>
               NOSH AI manages your automated emails. 
               By separating your lead list from the actual sending system, 
               we keep your data safe and accurate at all times.
             </p>
           </div>
           
           <div className="grid grid-cols-2 gap-4">
              <div className={cn(
                "p-6 rounded-3xl border transition-colors duration-500",
                theme === 'dark' ? "bg-white/[0.02] border-white/[0.03]" : "bg-neutral-100/50 border-neutral-200"
              )}>
                 <p className={cn(
                   "text-[9px] font-bold uppercase tracking-[0.2em] mb-4 transition-colors duration-500",
                   theme === 'dark' ? "text-white/20" : "text-neutral-400"
                 )}>The System</p>
                 <div className="flex items-center gap-3">
                    <Cpu className={cn(
                      "w-4 h-4 transition-colors duration-500",
                      theme === 'dark' ? "text-white/40" : "text-neutral-400"
                    )} />
                    <span className={cn(
                      "text-xl font-medium tracking-tight transition-colors duration-500",
                      theme === 'dark' ? "text-white/80" : "text-neutral-700"
                    )}>SENTINEL-X</span>
                 </div>
              </div>
              <div className={cn(
                "p-6 rounded-3xl border transition-colors duration-500",
                theme === 'dark' ? "bg-white/[0.02] border-white/[0.03]" : "bg-neutral-100/50 border-neutral-200"
              )}>
                 <p className={cn(
                   "text-[9px] font-bold uppercase tracking-[0.2em] mb-4 transition-colors duration-500",
                   theme === 'dark' ? "text-white/20" : "text-neutral-400"
                 )}>Status</p>
                 <div className="flex items-center gap-3">
                    <CheckCircle2 className={cn(
                      "w-4 h-4 transition-colors duration-500",
                      theme === 'dark' ? "text-white/40" : "text-neutral-400"
                    )} />
                    <span className="text-xl font-medium text-emerald-500 tracking-tight uppercase">Normal</span>
                 </div>
              </div>
           </div>
        </div>

        {/* Tech Infrastructure */}
        <div className="flex-[1.2] w-full space-y-10">
          <div className="flex items-center gap-6">
             <h3 className={cn(
               "text-[10px] font-bold uppercase tracking-[0.3em] whitespace-nowrap transition-colors duration-500",
               theme === 'dark' ? "text-white/20" : "text-neutral-400"
             )}>Apps we use</h3>
             <div className={cn(
               "h-px flex-1 transition-colors duration-500",
               theme === 'dark' ? "bg-white/[0.05]" : "bg-neutral-200"
             )}></div>
          </div>
          
          <div className={cn(
            "grid grid-cols-1 sm:grid-cols-2 gap-px border rounded-[24px] overflow-hidden transition-colors duration-500",
            theme === 'dark' ? "bg-white/5 border-white/5" : "bg-neutral-200 border-neutral-200"
          )}>
            {[
              { name: 'Google Sheets', desc: 'Lead List', icon: Database },
              { name: 'n8n Engine', desc: 'Automatic Work', icon: Workflow },
              { name: 'Cloud Server', desc: 'The Server', icon: Server },
              { name: 'Email Tracker', desc: 'Finding Replies', icon: Mail },
            ].map((tech) => (
              <div key={tech.name} className={cn(
                "p-6 flex items-start gap-4 transition-colors duration-500",
                theme === 'dark' ? "bg-black hover:bg-neutral-900" : "bg-white hover:bg-neutral-50"
              )}>
                 <div className={cn(
                   "w-10 h-10 shrink-0 flex items-center justify-center rounded-xl border transition-colors duration-500",
                   theme === 'dark' ? "bg-white/[0.03] border-white/[0.05]" : "bg-neutral-100 border-neutral-200"
                 )}>
                    <tech.icon className={cn(
                      "w-4 h-4 transition-colors duration-500",
                      theme === 'dark' ? "text-white/40" : "text-neutral-400"
                    )} />
                 </div>
                 <div className="min-w-0 pt-1">
                    <p className={cn(
                      "font-medium text-[13px] tracking-wide transition-colors duration-500",
                      theme === 'dark' ? "text-white/90" : "text-neutral-800"
                    )}>{tech.name}</p>
                    <p className={cn(
                      "text-[9px] font-bold uppercase tracking-widest mt-1 transition-colors duration-500",
                      theme === 'dark' ? "text-white/30" : "text-neutral-400"
                    )}>{tech.desc}</p>
                 </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};


export default Settings;
