
import React from 'react';
import { 
  Zap, ChevronRight, Crown, DollarSign, TrendingUp, Users, MousePointer2, 
  Smartphone, Globe, Radar, Fingerprint, Gauge, ArrowRight, Flame, Megaphone, Target,
  Infinity, ShieldCheck
} from 'lucide-react';

export const Dashboard = ({ db, setView }: any) => {
  return (
    <div className="space-y-24 animate-in fade-in duration-1000 pb-40 relative">
      <div className="absolute top-0 left-0 w-full h-full bg-emerald-600/5 blur-[500px] pointer-events-none"></div>
      
      {/* WELCOME BANNER */}
      <div className="bg-gradient-to-tr from-[#050505] to-[#0A0A0A] border border-white/5 rounded-[80px] p-20 relative overflow-hidden shadow-4xl group">
         <div className="absolute top-0 right-0 p-12 opacity-5 scale-150"><Infinity size={400} className="text-emerald-500"/></div>
         <div className="relative z-10 space-y-6">
            <h3 className="text-8xl font-black text-white italic tracking-tighter uppercase leading-none">ZERO <span className="text-emerald-500">BILL.</span></h3>
            <p className="text-4xl font-bold text-slate-700 italic max-w-3xl leading-tight">మీకు ఎటువంటి ఖర్చు ఉండదు. ఇది లైఫ్ టైమ్ ఫ్రీగా అన్‌లిమిటెడ్ పోస్ట్‌ల కోసం డిజైన్ చేయబడింది.</p>
            <div className="flex gap-6 pt-10">
               <button onClick={() => setView('manage-jobs')} className="bg-emerald-600 px-12 py-6 rounded-3xl font-black uppercase text-[12px] tracking-widest shadow-4xl hover:bg-white hover:text-black transition-all italic">START POSTING NOW</button>
               <div className="flex items-center gap-4 text-emerald-500 font-black uppercase text-[10px] tracking-widest px-8 border border-emerald-500/20 rounded-3xl bg-emerald-500/5 italic">
                  <ShieldCheck size={16}/> Sovereign Free Node Active
               </div>
            </div>
         </div>
      </div>

      {/* METRICS */}
      <div className="grid lg:grid-cols-4 gap-12 relative z-10">
        {[
          { l: "FREE STORAGE", v: "∞", i: <Infinity size={36}/>, c: "indigo", d: "No Database Bills" },
          { l: "ACTIVE ADMINS", v: "TEAM", i: <Users size={36}/>, c: "emerald", d: "Shared Access Ready" },
          { l: "SYNC SPEED", v: "0ms", i: <Zap size={36}/>, c: "cyan", d: "Instant Cloud Update" },
          { l: "MOBILE SCORE", v: "100", i: <Smartphone size={36}/>, c: "red", d: "Ultra Neat Layout" }
        ].map((stat, i) => (
          <div key={i} className="bg-[#050505] border border-white/5 rounded-[60px] p-12 group hover:border-emerald-500/50 transition-all shadow-3xl">
            <div className={`w-20 h-20 bg-${stat.c}-500/10 text-${stat.c}-500 rounded-2xl flex items-center justify-center mb-10 transition-transform group-hover:rotate-12`}>{stat.i}</div>
            <h4 className="text-7xl font-black text-white italic tracking-tighter leading-none">{stat.v}</h4>
            <p className="text-[12px] font-black uppercase text-slate-700 tracking-[0.8em] mt-6">{stat.l}</p>
            <p className={`text-[10px] font-black text-${stat.c}-500 uppercase tracking-widest mt-2`}>{stat.d}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
