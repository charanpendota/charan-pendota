
import React, { useState } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import { 
  Trash2, Edit3, X, RefreshCw, Plus, 
  SearchCode, Radar, Zap, Crown, Sparkles, AlertCircle, TrendingUp, Share2, Camera, 
  Film, Mic, MessageSquare, Target, BarChart, Ghost, Rocket, Smartphone, CheckCircle
} from 'lucide-react';

export const ManageJobs = ({ db, updateDB }: any) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [editForm, setEditForm] = useState<any>(null);
  const [urlInput, setUrlInput] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [isForgingViral, setIsForgingViral] = useState<string | null>(null);
  const [reelScript, setReelScript] = useState<string | null>(null);

  const initialForm = {
    id: `j_${Date.now()}`,
    title: '',
    title_te: '',
    org: '',
    qualification: '',
    lastDate: '',
    section: 'govt',
    summary: '',
    stepByStep: '',
    metaKeywords: '',
    neatnessScore: 100,
    thumbnail: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1000'
  };

  const handleNeuralForge = async () => {
    if (!urlInput) return;
    setIsAiLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `HYPERION SOVEREIGN V160: Analyze URI: ${urlInput}. 
      1. VIRAL TITLES: Eng/Te focusing on high-click revenue.
      2. NEATNESS SCORING: Provide a 'neatnessScore' (1-100) based on content structure for mobile.
      3. SUMMARY: Professional narrative.
      4. SEO: Matrix of 50 keywords.
      Return STRICT JSON.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: prompt,
        config: { 
          thinkingConfig: { thinkingBudget: 32768 },
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              title_te: { type: Type.STRING },
              org: { type: Type.STRING },
              qualification: { type: Type.STRING },
              lastDate: { type: Type.STRING },
              section: { type: Type.STRING },
              summary: { type: Type.STRING },
              neatnessScore: { type: Type.NUMBER },
              metaKeywords: { type: Type.STRING }
            }
          }
        }
      });
      
      const res = JSON.parse(response.text);
      setEditForm({ ...initialForm, ...res });
      setIsAdding(true);
      setUrlInput('');
    } catch (e) {
      alert("Hyperion link failure. Check connectivity.");
    } finally {
      setIsAiLoading(false);
    }
  };

  const forgeViralReelScript = async (job: any) => {
    setIsAiLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `Create a viral 30-second Instagram Reel script in Telugu for: ${job.title}. Focus on energy and click-through CTA.`;
      const response = await ai.models.generateContent({ model: 'gemini-3-flash-preview', contents: prompt });
      setReelScript(response.text);
    } catch (e) { alert("Script Forge failed."); } finally { setIsAiLoading(false); }
  };

  const commitToRegistry = () => {
    if (isAdding) {
      updateDB((p: any) => ({ ...p, jobs: [editForm, ...p.jobs] }));
      setIsAdding(false);
    } else {
      updateDB((p: any) => ({ ...p, jobs: p.jobs.map((j: any) => j.id === editingId ? editForm : j) }));
      setEditingId(null);
    }
    setEditForm(null);
  };

  return (
    <div className="space-y-20 animate-in fade-in duration-1000 pb-64">
      
      {/* COMMAND INPUT */}
      <div className="bg-[#050505] border border-emerald-500/30 p-16 md:p-20 rounded-[80px] space-y-16 shadow-4xl relative overflow-hidden group">
         <div className="absolute top-0 right-0 p-16 opacity-5 rotate-12 transition-transform duration-1000 group-hover:rotate-0"><Rocket size={450} className="text-emerald-500"/></div>
         <div className="flex flex-col xl:flex-row justify-between items-center gap-10 relative z-10">
            <div className="space-y-6 text-center xl:text-left">
               <h2 className="text-7xl md:text-8xl font-black tracking-tighter text-white uppercase italic leading-none">HYPERION <span className="text-emerald-500">FORGE.</span></h2>
               <p className="text-[14px] font-black uppercase text-slate-700 tracking-[1em] italic">Neatness Scored Asset Generation</p>
            </div>
            <button onClick={() => { setEditForm(initialForm); setIsAdding(true); }} className="bg-emerald-600 text-white px-16 py-8 md:px-20 md:py-10 rounded-full font-black uppercase text-[15px] tracking-widest hover:bg-white hover:text-black transition-all shadow-4xl active:scale-95">
               <Plus className="inline mr-6" size={32}/> MANUAL INJECTION
            </button>
         </div>

         <div className="relative z-10 bg-black border border-white/5 rounded-[60px] p-4 flex items-center shadow-inner focus-within:border-emerald-600 transition-all">
            <SearchCode className="text-slate-800 ml-12" size={40}/>
            <input 
              className="bg-transparent w-full px-8 py-6 outline-none font-black text-2xl md:text-3xl placeholder:text-slate-900 text-emerald-500"
              placeholder="Inject Source URI for Hyperion Forge..."
              value={urlInput}
              onChange={e => setUrlInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleNeuralForge()}
            />
            <button onClick={handleNeuralForge} disabled={isAiLoading || !urlInput} className="bg-cyan-600 text-white px-10 py-6 md:px-20 md:py-8 rounded-[48px] font-black uppercase text-[12px] tracking-widest hover:bg-white hover:text-cyan-600 transition-all shadow-4xl flex items-center gap-6">
               {isAiLoading ? <RefreshCw className="animate-spin" size={24}/> : <Zap size={24}/>} {isAiLoading ? 'SYNCING...' : 'AI FORGE'}
            </button>
         </div>
      </div>

      {/* REGISTRY NODES */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
        {db.jobs.map((j: any) => (
          <div key={j.id} className="bg-[#050505] border border-white/5 rounded-[60px] p-10 hover:border-emerald-500/50 transition-all group shadow-2xl flex flex-col relative h-[650px] justify-between overflow-hidden">
             <div className="h-56 relative overflow-hidden rounded-[48px] border border-white/5 shadow-inner">
                <img src={j.thumbnail} className="w-full h-full object-cover grayscale opacity-20 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000" />
                <div className="absolute top-6 left-6 bg-black/70 backdrop-blur px-6 py-2 rounded-full text-[9px] font-black uppercase tracking-widest border border-white/10">{j.section}</div>
                <div className="absolute bottom-4 right-4 bg-indigo-600 text-white px-5 py-2 rounded-full text-[9px] font-black shadow-4xl flex items-center gap-2"><Smartphone size={12}/> NEAT: {j.neatnessScore || '100'}%</div>
             </div>
             <div className="flex-1 space-y-6 pt-10">
                <h4 className="text-3xl font-black text-white italic uppercase leading-none line-clamp-2 group-hover:text-emerald-400 transition-colors tracking-tighter">{j.title}</h4>
                <p className="text-[12px] font-black text-slate-800 uppercase tracking-widest leading-relaxed line-clamp-2 italic">"{j.summary}"</p>
             </div>
             <div className="pt-8 border-t border-white/5 flex flex-col gap-6">
                <div className="flex justify-between items-center">
                   <div className="flex gap-4">
                      <button onClick={() => {setEditingId(j.id); setEditForm({...j});}} className="p-5 bg-white/5 rounded-[28px] hover:bg-emerald-600 hover:text-white transition-all shadow-xl"><Edit3 size={20}/></button>
                      <button onClick={() => forgeViralReelScript(j)} className="p-5 bg-indigo-600/10 text-indigo-500 rounded-[28px] border border-indigo-500/20 hover:bg-indigo-600 hover:text-white transition-all shadow-xl">
                         <Film size={20}/>
                      </button>
                      <button onClick={() => updateDB((p:any)=>({...p, jobs: p.jobs.filter((x:any)=>x.id!==j.id)}))} className="p-5 bg-red-500/10 text-red-500 rounded-[28px] border border-red-500/20 hover:bg-red-500 hover:text-white transition-all shadow-xl"><Trash2 size={20}/></button>
                   </div>
                   <div className="flex items-center gap-3 text-emerald-500 animate-pulse">
                      <CheckCircle size={14}/> <span className="text-[10px] font-black uppercase tracking-widest">LIVE</span>
                   </div>
                </div>
             </div>
          </div>
        ))}
      </div>

      {/* SYNTHESIS MODAL (APPLE STYLE) */}
      {(editingId || isAdding) && (
        <div className="fixed inset-0 z-[2000] bg-black/99 backdrop-blur-5xl flex items-center justify-center p-6 overflow-y-auto">
          <div className="bg-[#050505] border border-white/10 rounded-[100px] w-full max-w-[1400px] p-16 md:p-24 space-y-16 animate-in zoom-in-95 duration-700 relative my-auto shadow-4xl">
            <div className="flex justify-between items-center">
              <h3 className="text-7xl font-black italic uppercase tracking-tighter text-white">HYPERION <span className="text-emerald-500">SYNTH.</span></h3>
              <button onClick={() => { setEditingId(null); setIsAdding(false); setEditForm(null); }} className="p-8 bg-white/5 rounded-full hover:bg-red-600 transition-all border border-white/5 shadow-4xl"><X size={32}/></button>
            </div>
            
            <div className="grid lg:grid-cols-12 gap-16 overflow-y-auto max-h-[60vh] pr-6 scrollbar-hide pb-10">
              <div className="lg:col-span-8 space-y-10">
                 <div className="space-y-4">
                    <label className="text-[10px] font-black text-slate-700 uppercase tracking-widest px-8">Eng Title</label>
                    <input className="w-full bg-black border border-white/5 rounded-full px-12 py-8 text-3xl font-black text-white outline-none focus:border-emerald-600 shadow-inner italic" value={editForm.title} onChange={e => setEditForm({...editForm, title: e.target.value})} />
                 </div>
                 <div className="space-y-4">
                    <label className="text-[10px] font-black text-slate-700 uppercase tracking-widest px-8">Tel Title</label>
                    <input className="w-full bg-black border border-white/5 rounded-full px-12 py-8 text-3xl font-black text-emerald-500 outline-none focus:border-emerald-600 shadow-inner italic" value={editForm.title_te} onChange={e => setEditForm({...editForm, title_te: e.target.value})} />
                 </div>
                 <div className="space-y-4">
                    <label className="text-[10px] font-black text-slate-700 uppercase tracking-widest px-8">Narrative Summary</label>
                    <textarea className="w-full bg-black border border-white/5 rounded-[60px] p-12 text-slate-400 font-medium text-2xl min-h-[300px] outline-none italic leading-relaxed" value={editForm.summary} onChange={e => setEditForm({...editForm, summary: e.target.value})} />
                 </div>
              </div>
              <div className="lg:col-span-4 space-y-10">
                 <div className="space-y-4">
                    <label className="text-[10px] font-black text-slate-700 uppercase tracking-widest px-8">Mobile Neatness Score</label>
                    <input type="number" className="w-full bg-black border border-white/5 rounded-full px-10 py-6 text-emerald-500 font-black text-3xl italic" value={editForm.neatnessScore} onChange={e => setEditForm({...editForm, neatnessScore: e.target.value})} />
                 </div>
                 <div className="space-y-4">
                    <label className="text-[10px] font-black text-slate-700 uppercase tracking-widest px-8">SEO Matrix</label>
                    <textarea className="w-full bg-black border border-white/5 rounded-[48px] p-10 text-slate-500 font-bold text-xs min-h-[250px] outline-none italic" value={editForm.metaKeywords} onChange={e => setEditForm({...editForm, metaKeywords: e.target.value})} />
                 </div>
              </div>
            </div>

            <div className="pt-10 border-t border-white/10">
                <button onClick={commitToRegistry} className="w-full bg-emerald-600 py-12 rounded-[60px] font-black uppercase tracking-[0.8em] text-[18px] shadow-4xl hover:bg-white hover:text-black transition-all group italic">
                    DEPLOY TO HYPERION NEXUS
                </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
