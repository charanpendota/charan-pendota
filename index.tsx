
import React, { useState, useEffect, createContext } from 'react';
import { createRoot } from 'react-dom/client';
import { 
  LayoutDashboard, Settings as SettingsIcon, ChevronRight, 
  Megaphone, Globe, Cpu, Ghost, Database, Command, Crown,
  Lock, ShieldCheck, Cloud, Wifi, LogOut, User, Activity, Server,
  Infinity, Zap, Share2, PlusCircle, Layout
} from 'lucide-react';

// Modular Components
import { Dashboard } from './Dashboard';
import { ManageJobs } from './ManageJobs';
import { ManageExams } from './ManageExams';
import { Settings } from './Settings';
import { PublicPortal } from './PublicPortal';

const DB_KEY = 'student_dialup_ultra_v180';

export const LangContext = createContext<{lang: 'en' | 'te', setLang: (l: 'en' | 'te') => void}>({lang: 'en', setLang: () => {}});

class StorageService {
  static getLocalDB() {
    const data = localStorage.getItem(DB_KEY);
    if (data) return JSON.parse(data);
    return this.getDefaults();
  }

  static getDefaults() {
    return { 
      jobs: [],
      exams: [],
      products: [],
      promotions: [],
      ticker: "WELCOME TO STUDENT DIALUP ADMIN PANEL • TEAM WORKSPACE ACTIVE",
      analytics: { views: 0, users: 0, activeNow: 0, revenue: 0, mobileTraffic: "99%" }, 
      contactInfo: {
        whatsapp: "+91",
        telegram: "",
        instagram: "",
        youtube: "",
        adminKey: "8888" // Default Master Key
      }
    };
  }

  static saveLocalDB(db: any) {
    localStorage.setItem(DB_KEY, JSON.stringify(db));
  }
}

const App = () => {
  const [lang, setLang] = useState<'en' | 'te'>('te');
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminPass, setAdminPass] = useState('');
  const [view, setView] = useState<any>('dashboard');
  const [db, setDb] = useState(StorageService.getLocalDB());

  useEffect(() => { 
    StorageService.saveLocalDB(db); 
  }, [db]);

  const updateDB = (updater: (prev: any) => any) => {
    setDb((prev: any) => {
      const next = updater(prev);
      StorageService.saveLocalDB(next);
      return next;
    });
  };

  const handleAdminAuth = () => {
    if (adminPass === db.contactInfo.adminKey) {
      setIsAuthenticated(true);
    } else {
      alert("తప్పుడు పాస్‌వర్డ్. దయచేసి సరైన కీ ని ఎంటర్ చేయండి.");
    }
  };

  if (!isAdminMode) {
    return (
      <LangContext.Provider value={{lang, setLang}}>
        <PublicPortal db={db} setAdminMode={() => setIsAdminMode(true)} updateDB={updateDB} />
      </LangContext.Provider>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#000] flex items-center justify-center p-6 font-sans">
        <div className="max-w-xl w-full bg-[#080808] border border-white/10 rounded-[80px] p-20 text-center shadow-4xl animate-in zoom-in-95 duration-500">
           <div className="w-32 h-32 bg-emerald-600 rounded-[40px] flex items-center justify-center mx-auto shadow-4xl mb-12">
              <Lock size={56} className="text-white"/>
           </div>
           <div className="space-y-6 mb-12">
              <h2 className="text-5xl font-black italic uppercase tracking-tighter text-white">TEAM <span className="text-emerald-500">LOGIN.</span></h2>
              <p className="text-xl font-bold text-slate-700 italic uppercase">అడ్మిన్ లాగిన్ - అందరికీ ఒకే కీ</p>
           </div>
           <div className="space-y-8">
             <input 
               type="password" 
               className="w-full bg-black border border-white/5 rounded-[40px] px-12 py-8 text-white font-black text-center text-4xl outline-none focus:border-emerald-600 transition-all shadow-inner placeholder:text-slate-900" 
               placeholder="••••" 
               value={adminPass} 
               onChange={e => setAdminPass(e.target.value)}
               onKeyDown={e => e.key === 'Enter' && handleAdminAuth()}
             />
             <button onClick={handleAdminAuth} className="w-full bg-emerald-600 py-10 rounded-[40px] font-black uppercase text-[14px] tracking-[0.3em] hover:bg-white hover:text-black transition-all shadow-4xl italic">ENTER COMMAND CENTER</button>
             <button onClick={() => setIsAdminMode(false)} className="text-[12px] font-black text-slate-800 uppercase tracking-widest hover:text-white transition-colors">Go Back to Site</button>
           </div>
        </div>
      </div>
    );
  }

  return (
    <LangContext.Provider value={{lang, setLang}}>
      <div className="min-h-screen bg-[#000] text-slate-100 flex font-sans overflow-hidden selection:bg-emerald-600/30">
        
        {/* ULTRA-NEAT SIDEBAR */}
        <aside className="h-screen sticky top-0 bg-[#050505] border-r border-white/5 w-80 flex flex-col z-[1000] shadow-4xl">
          <div className="p-12 flex items-center gap-6 border-b border-white/5 bg-black/50">
            <div className="w-16 h-16 bg-gradient-to-tr from-emerald-600 to-indigo-600 text-white rounded-3xl flex items-center justify-center shadow-4xl">
              <Layout size={36}/>
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tighter text-white uppercase italic leading-none">ADMIN<span className="text-emerald-500">HUB</span></h1>
              <p className="text-[8px] font-black uppercase text-slate-800 tracking-[0.6em] mt-2">TEAM EDITION</p>
            </div>
          </div>
          
          <nav className="flex-1 px-6 space-y-4 mt-10 overflow-y-auto scrollbar-hide pb-24">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20}/>, group: 'CORE' },
              { id: 'manage-jobs', label: 'Add Post', icon: <PlusCircle size={20}/>, group: 'CONTENT' },
              { id: 'manage-exams', label: 'Exam Node', icon: <Database size={20}/>, group: 'EXAMS' },
              { id: 'settings', label: 'Team Sync', icon: <Infinity size={20}/>, group: 'SYSTEM' },
            ].map((item, idx, arr) => (
              <React.Fragment key={item.id}>
                 {(idx === 0 || arr[idx-1].group !== item.group) && (
                   <p className="px-8 py-4 text-[9px] font-black text-slate-800 uppercase tracking-[0.6em] mt-10 border-t border-white/5 pt-10">{item.group}</p>
                 )}
                <button onClick={() => setView(item.id as any)} className={`w-full flex items-center gap-6 px-10 py-6 rounded-[32px] transition-all group ${view === item.id ? 'bg-emerald-600 text-white shadow-3xl scale-105 italic font-black' : 'text-slate-600 hover:text-white hover:bg-white/5 font-bold'}`}>
                  <span className="shrink-0">{item.icon}</span>
                  <span className="text-[13px] uppercase tracking-widest">{item.label}</span>
                </button>
              </React.Fragment>
            ))}
          </nav>

          <div className="p-10 border-t border-white/5 bg-black/80 space-y-6">
            <div className="px-6 py-4 bg-emerald-500/5 rounded-3xl border border-emerald-500/10 flex items-center gap-5">
               <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_15px_rgba(16,185,129,0.8)]"></div>
               <span className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.2em]">TEAM_ONLINE</span>
            </div>
            <button onClick={() => setIsAuthenticated(false)} className="w-full h-20 flex items-center justify-center gap-4 text-red-500 bg-red-500/5 border border-red-500/10 rounded-[32px] hover:bg-red-600 hover:text-white transition-all font-black uppercase text-[12px] tracking-widest italic shadow-xl">
              <LogOut size={24}/> EXIT HUB
            </button>
          </div>
        </aside>

        {/* MAIN COMMAND AREA */}
        <main className="flex-1 flex flex-col h-screen overflow-hidden bg-[#000]">
          <header className="h-28 border-b border-white/5 bg-black/40 backdrop-blur-5xl px-16 flex items-center justify-between shrink-0 relative z-[500]">
             <div className="flex items-center gap-8">
                <Command className="text-emerald-500" size={32}/>
                <h2 className="text-[14px] font-black uppercase tracking-[0.5em] text-slate-700 italic flex items-center gap-4">
                  SYSTEM_DASHBOARD <ChevronRight className="text-slate-800" size={16}/> <span className="text-white underline decoration-emerald-500 underline-offset-8">{view.toUpperCase()}</span>
                </h2>
             </div>
             <div className="flex items-center gap-8">
                <div className="px-8 py-3 bg-white/5 rounded-full border border-white/5 flex items-center gap-4">
                   <User size={14} className="text-emerald-500"/>
                   <span className="text-[10px] font-black text-white uppercase tracking-widest">ACTIVE_SESSION</span>
                </div>
             </div>
          </header>
          
          <div className="flex-1 overflow-y-auto p-16 scrollbar-hide">
            <div className="max-w-[1700px] mx-auto pb-64">
              {view === 'dashboard' && <Dashboard db={db} setView={setView} />}
              {view === 'manage-jobs' && <ManageJobs db={db} updateDB={updateDB} />}
              {view === 'manage-exams' && <ManageExams db={db} updateDB={updateDB} />}
              {view === 'settings' && <Settings db={db} updateDB={updateDB} />}
            </div>
          </div>
        </main>
      </div>
    </LangContext.Provider>
  );
};
