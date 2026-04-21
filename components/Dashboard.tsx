
import React, { useState, useEffect } from 'react';
import { ResponsiveContainer, Tooltip, PieChart, Pie, Cell } from 'recharts';
import { fetchSheetData, DashboardMetrics } from '../services/sheetService';
import { 
  RefreshCcw, 
  Users, 
  MessageSquare, 
  Send, 
  Clock, 
  AlertCircle,
  BarChart3,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { cn } from '../lib/utils';

interface DashboardProps {
  theme?: 'dark' | 'light';
}

const Dashboard: React.FC<DashboardProps> = ({ theme = 'dark' }) => {
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = async (isManual = false) => {
    if (isManual) setRefreshing(true);
    const data = await fetchSheetData();
    setMetrics(data);
    setLoading(false);
    if (isManual) {
      setTimeout(() => setRefreshing(false), 800);
    }
  };

  useEffect(() => {
    loadData();
    const interval = setInterval(() => loadData(false), 30000);
    return () => clearInterval(interval);
  }, []);

  if (loading || !metrics) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh] gap-4">
        <div className={cn(
          "w-8 h-8 border-2 border-t-emerald-500 rounded-full animate-spin",
          theme === 'dark' ? "border-white/5" : "border-neutral-200"
        )}></div>
        <p className={cn(
          "text-[10px] uppercase tracking-[0.2em] transition-colors duration-500",
          theme === 'dark' ? "text-white/40" : "text-neutral-400"
        )}>Getting the latest data...</p>
      </div>
    );
  }

  const emailData = [
    { name: 'Emails Sent', value: metrics.email.sent, color: '#6366F1' },
    { name: 'People Replied', value: metrics.email.replied, color: '#10B981' },
    { name: 'Waiting for reply', value: metrics.email.followUps, color: '#F59E0B' },
    { name: 'On Hold', value: metrics.email.idle, color: theme === 'dark' ? '#3F3F46' : '#D4D4D8' },
  ];

  return (
    <div className="space-y-16 animate-in">
      
      {/* Overview Header */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-6">
        <div className="space-y-2">
           <h2 className={cn(
             "text-4xl font-medium tracking-tight transition-colors duration-500",
             theme === 'dark' ? "text-white/90" : "text-neutral-800"
           )}>My Email <span className="opacity-40">Stats</span></h2>
           <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full border border-emerald-500/20 bg-emerald-500/5">
                <div className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Live</span>
              </div>
              <span className={cn(
                "text-[11px] uppercase tracking-wider transition-colors duration-500",
                theme === 'dark' ? "text-white/30" : "text-neutral-400"
              )}>Checking {metrics.totalLeads} People</span>
           </div>
        </div>
        
        <button 
          onClick={() => loadData(true)}
          disabled={refreshing}
          className={cn(
            "group relative flex items-center gap-2.5 px-6 py-3 rounded-full border transition-all text-xs font-medium tracking-tight disabled:opacity-50 overflow-hidden",
            theme === 'dark' 
              ? "bg-white/5 hover:bg-white/10 text-white/80 border-white/5" 
              : "bg-white hover:bg-neutral-50 text-neutral-800 border-neutral-200 shadow-sm"
          )}
        >
          <RefreshCcw className={cn("w-3.5 h-3.5 transition-transform duration-700", refreshing && "animate-spin")} />
          <span>{refreshing ? 'Refreshing...' : 'Update Data'}</span>
        </button>
      </div>

      {/* Primary Analytics Section */}
      <div className={cn(
        "grid grid-cols-1 md:grid-cols-12 gap-px border rounded-[32px] overflow-hidden transition-colors duration-500",
        theme === 'dark' ? "bg-white/5 border-white/5" : "bg-neutral-200 border-neutral-200"
      )}>
        
        {/* Efficiency Chart */}
        <div className={cn(
          "md:col-span-7 p-10 flex flex-col items-center justify-center lg:flex-row gap-12 border-r transition-colors duration-500",
          theme === 'dark' ? "bg-black border-white/5" : "bg-white border-neutral-200"
        )}>
           <div className="w-56 h-56 relative shrink-0">
             <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                 <Pie
                   data={emailData}
                   innerRadius={75}
                   outerRadius={100}
                   paddingAngle={4}
                   dataKey="value"
                   stroke="none"
                   cornerRadius={4}
                 >
                   {emailData.map((entry, index) => (
                     <Cell key={`cell-${index}`} fill={entry.color} />
                   ))}
                 </Pie>
                 <Tooltip 
                   contentStyle={{ 
                     background: theme === 'dark' ? '#000' : '#fff', 
                     border: theme === 'dark' ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)', 
                     borderRadius: '12px', 
                     fontSize: '10px' 
                   }}
                   itemStyle={{ color: theme === 'dark' ? '#fff' : '#000', padding: '2px 0' }}
                 />
               </PieChart>
             </ResponsiveContainer>
             <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
                <span className={cn(
                  "text-5xl font-light tracking-tighter transition-colors duration-500",
                  theme === 'dark' ? "text-white" : "text-neutral-900"
                )}>
                  {Math.round(((metrics.email.sent + metrics.email.replied + metrics.email.followUps) / (metrics.totalLeads || 1)) * 100)}%
                </span>
                <span className={cn(
                  "text-[9px] font-bold tracking-[0.2em] uppercase mt-2 transition-colors duration-500",
                  theme === 'dark' ? "text-white/30" : "text-neutral-400"
                )}>Overall Success</span>
             </div>
           </div>

           <div className="flex-1 w-full space-y-10">
              <div className="grid grid-cols-2 gap-8">
                 <div className="space-y-1">
                    <p className={cn(
                      "text-[10px] font-bold uppercase tracking-widest transition-colors duration-500",
                      theme === 'dark' ? "text-white/30" : "text-neutral-400"
                    )}>Total People</p>
                    <p className={cn(
                      "text-3xl font-medium transition-colors duration-500",
                      theme === 'dark' ? "text-white" : "text-neutral-900"
                    )}>{metrics.totalLeads}</p>
                 </div>
                 <div className="space-y-1">
                    <p className={cn(
                      "text-[10px] font-bold uppercase tracking-widest transition-colors duration-500",
                      theme === 'dark' ? "text-white/30" : "text-neutral-400"
                    )}>Replies</p>
                    <p className="text-3xl font-medium text-emerald-500">
                      {Math.round((metrics.email.replied / (metrics.email.sent || 1)) * 100)}%
                    </p>
                 </div>
              </div>

              <div className="space-y-4">
                 {[
                   { label: 'Emails Sent', val: metrics.email.sent, icon: Send, color: theme === 'dark' ? 'text-white' : 'text-neutral-900' },
                   { label: 'People Replied', val: metrics.email.replied, icon: MessageSquare, color: 'text-emerald-500' }
                 ].map(item => (
                   <div key={item.label} className={cn(
                     "flex items-center justify-between p-4 rounded-2xl border transition-colors duration-500",
                     theme === 'dark' ? "bg-white/[0.02] border-white/[0.03]" : "bg-neutral-50 border-neutral-200"
                   )}>
                      <div className="flex items-center gap-3">
                        <item.icon className={cn(
                          "w-4 h-4 transition-colors duration-500",
                          theme === 'dark' ? "text-white/40" : "text-neutral-400"
                        )} />
                        <span className={cn(
                          "text-[11px] font-medium tracking-wide transition-colors duration-500",
                          theme === 'dark' ? "text-white/60" : "text-neutral-600"
                        )}>{item.label}</span>
                      </div>
                      <span className={cn("text-lg font-medium", item.color)}>{item.val}</span>
                   </div>
                 ))}
              </div>
           </div>
        </div>

        {/* Secondary Metrics Rail */}
        <div className={cn(
          "md:col-span-5 p-10 flex flex-col justify-between transition-colors duration-500",
          theme === 'dark' ? "bg-neutral-950" : "bg-neutral-50/50"
        )}>
           <div className="space-y-8">
              <h4 className={cn(
                "text-[10px] font-bold uppercase tracking-[0.2em] transition-colors duration-500",
                theme === 'dark' ? "text-white/40" : "text-neutral-400"
              )}>Where everyone is</h4>
              <div className="space-y-8">
                 {[
                   { label: 'Waiting for reply', val: metrics.email.followUps, color: 'bg-amber-500' },
                   { label: 'On Hold', val: metrics.email.idle, color: theme === 'dark' ? 'bg-neutral-800' : 'bg-neutral-300' },
                   { label: 'Errors', val: metrics.email.failed, color: 'bg-rose-500' }
                 ].map(item => (
                   <div key={item.label} className="space-y-3">
                      <div className="flex justify-between items-baseline px-0.5">
                         <span className={cn(
                           "text-[11px] font-medium uppercase tracking-tight transition-colors duration-500",
                           theme === 'dark' ? "text-white/50" : "text-neutral-500"
                         )}>{item.label}</span>
                         <span className={cn(
                           "text-xs font-mono transition-colors duration-500",
                           theme === 'dark' ? "text-white/80" : "text-neutral-700"
                         )}>{item.val}</span>
                      </div>
                      <div className={cn(
                        "h-1 w-full rounded-full overflow-hidden transition-colors duration-500",
                        theme === 'dark' ? "bg-white/[0.03]" : "bg-neutral-200"
                      )}>
                         <div 
                           className={cn("h-full rounded-full transition-all duration-1000", item.color)}
                           style={{ width: `${(item.val / (metrics.totalLeads || 1)) * 100}%` }}
                         />
                      </div>
                   </div>
                 ))}
              </div>
           </div>

           <div className={cn(
             "mt-12 p-6 rounded-2xl border flex items-center gap-4 group transition-all duration-500",
             theme === 'dark' 
               ? "bg-white/[0.02] border-white/[0.03]" 
               : "bg-white border-neutral-200 shadow-sm"
           )}>
              <div className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center transition-all",
                theme === 'dark' 
                  ? "bg-white/5 text-white/40 group-hover:text-white group-hover:bg-white/10" 
                  : "bg-neutral-100 text-neutral-400 group-hover:text-neutral-900 group-hover:bg-neutral-200"
              )}>
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="space-y-0.5">
                <p className={cn(
                  "text-[10px] font-bold uppercase tracking-widest transition-colors duration-500",
                  theme === 'dark' ? "text-white/30" : "text-neutral-400"
                )}>Reply Finder</p>
                <p className={cn(
                  "text-xs font-medium transition-colors duration-500",
                  theme === 'dark' ? "text-white/80" : "text-neutral-700"
                )}>Checking for replies now</p>
              </div>
           </div>
        </div>

      </div>

      {/* Logic/Architecture Grid */}
      <div className={cn(
        "grid grid-cols-1 md:grid-cols-3 gap-px border rounded-[32px] overflow-hidden transition-colors duration-500",
        theme === 'dark' ? "bg-white/5 border-white/5" : "bg-neutral-200 border-neutral-200"
      )}>
          {[
            { id: '01', title: 'Getting Data', desc: 'Securely reads your Google Sheet to find people to email.', icon: Users },
            { id: '02', title: 'Auto Follow-up', desc: 'Automatically sends 3 emails in a row to catch people.', icon: Zap },
            { id: '03', title: 'Stop Automatically', desc: 'Stops sending emails immediately after someone replies.', icon: ShieldCheck }
          ].map(item => (
            <div key={item.id} className={cn(
              "p-10 space-y-6 transition-colors duration-500",
              theme === 'dark' ? "bg-black hover:bg-neutral-950" : "bg-white hover:bg-neutral-50"
            )}>
               <div className={cn(
                 "w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-500",
                 theme === 'dark' ? "bg-white/5" : "bg-neutral-100"
               )}>
                  <item.icon className={cn(
                    "w-5 h-5 transition-colors duration-500",
                    theme === 'dark' ? "text-white/40" : "text-neutral-400"
                  )} />
               </div>
               <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <span className={cn(
                      "text-[11px] font-mono transition-colors duration-500",
                      theme === 'dark' ? "text-white/20" : "text-neutral-300"
                    )}>{item.id}</span>
                    <h5 className={cn(
                      "font-bold text-xs uppercase tracking-[0.15em] transition-colors duration-500",
                      theme === 'dark' ? "text-white/90" : "text-neutral-800"
                    )}>{item.title}</h5>
                  </div>
                  <p className={cn(
                    "text-[11px] leading-relaxed font-medium transition-colors duration-500",
                    theme === 'dark' ? "text-white/40" : "text-neutral-500"
                  )}>{item.desc}</p>
               </div>
            </div>
          ))}
      </div>
    </div>
  );
};


export default Dashboard;
