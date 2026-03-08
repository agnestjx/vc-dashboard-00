import React, { useState } from 'react';
import { Sparkles, AlertTriangle, Lightbulb, Target, Brain, ChevronDown, RefreshCw, Cpu } from 'lucide-react';
import { generateAIInsights } from '../../lib/utils/aiService';

const InsightCard = ({ title, value, icon: Icon, colorClass }) => (
  <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex items-center gap-3 mb-3">
      <div className={`p-2 rounded-xl ${colorClass}`}>
        <Icon size={18} />
      </div>
      <span className="text-xs font-black text-slate-400 uppercase tracking-widest">{title}</span>
    </div>
    <div className="text-xl font-black text-slate-900 truncate">{value}</div>
  </div>
);

const InsightsPanel = ({ stats }) => {
  const [model, setModel] = useState('gemini-2.0-flash');
  const [aiInsights, setAiInsights] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const isGemini25 = model.includes('gemini-2.5');

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await generateAIInsights(stats, model);
      setAiInsights(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 mb-12">
      {/* Static Insights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <InsightCard 
          title="Top Performer" 
          value={stats.insights.bestProduct} 
          icon={Target} 
          colorClass="bg-blue-50 text-blue-600"
        />
        <InsightCard 
          title="Best Channel" 
          value={stats.insights.bestChannel} 
          icon={RefreshCw} 
          colorClass="bg-indigo-50 text-indigo-600"
        />
        <InsightCard 
          title="Peak Day" 
          value={stats.insights.highestRevenueDay} 
          icon={RefreshCw} 
          colorClass="bg-amber-50 text-amber-600"
        />
        <InsightCard 
          title="Highest Conv." 
          value={stats.insights.bestConversionChannel} 
          icon={Sparkles} 
          colorClass="bg-emerald-50 text-emerald-600"
        />
      </div>

      {/* AI Insights Section */}
      <div className={`rounded-[2.5rem] p-8 md:p-12 text-white shadow-2xl transition-all duration-700 relative overflow-hidden group ${
        isGemini25 
          ? 'bg-gradient-to-br from-indigo-950 via-slate-900 to-blue-950 shadow-indigo-900/40' 
          : 'bg-slate-900 shadow-blue-900/20'
      }`}>
        <div className={`absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl -mr-20 -mt-20 transition-all duration-700 ${
          isGemini25 ? 'bg-indigo-500/20 group-hover:bg-indigo-500/30' : 'bg-blue-600/10 group-hover:bg-blue-600/20'
        }`}></div>
        
        <div className="relative z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-10">
            <div className="space-y-2">
              <div className={`flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] transition-colors ${
                isGemini25 ? 'text-indigo-400' : 'text-blue-400'
              }`}>
                {isGemini25 ? <Sparkles size={16} className="animate-pulse" /> : <Brain size={16} />}
                {isGemini25 ? 'Quantum Cognitive Synthesis' : 'Cognitive Analysis'}
              </div>
              <h3 className="text-3xl font-black tracking-tight flex items-center gap-3">
                AI Strategy Engine
                {isGemini25 && <span className="text-[10px] px-2 py-0.5 bg-indigo-500/20 border border-indigo-400/30 rounded-full text-indigo-300 font-black">v2.5 PREVIEW</span>}
              </h3>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="relative">
                <select 
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  className="appearance-none bg-white/5 border border-white/10 text-white text-xs font-bold py-3 pl-4 pr-10 rounded-xl hover:bg-white/10 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                >
                  <optgroup label="Next-Gen Gemini 2.5" className="text-slate-900 bg-slate-100">
                    <option value="gemini-2.5-flash">Gemini 2.5 Flash (Ultra Precision)</option>
                    <option value="gemini-2.5-pro">Gemini 2.5 Pro (Deep Reasoning)</option>
                  </optgroup>
                  <optgroup label="Standard Models" className="text-slate-900 bg-slate-100">
                    <option value="gemini-2.0-flash">Gemini 2.0 Flash (Default)</option>
                    <option value="gemini-flash-latest">Gemini 1.5 Flash (Stable)</option>
                    <option value="gemini-pro-latest">Gemini 1.5 Pro (Stable)</option>
                  </optgroup>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" size={14} />
              </div>
              
              <button 
                onClick={handleGenerate}
                disabled={loading}
                className={`px-8 py-3 disabled:bg-slate-700 text-white text-xs font-black uppercase tracking-widest rounded-xl transition-all shadow-lg flex items-center gap-2 active:scale-95 ${
                  isGemini25 
                    ? 'bg-indigo-600 hover:bg-indigo-500 shadow-indigo-600/20' 
                    : 'bg-blue-600 hover:bg-blue-500 shadow-blue-600/20'
                }`}
              >
                {loading ? <RefreshCw className="animate-spin" size={16} /> : <Cpu size={16} />}
                {loading ? (isGemini25 ? 'Synthesizing...' : 'Processing...') : 'Generate Insights'}
              </button>
            </div>
          </div>

          {error && (
            <div className="bg-rose-500/10 border border-rose-500/20 p-6 rounded-2xl text-rose-200 text-sm font-medium mb-8">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle size={16} />
                <span className="font-bold">AI Analysis Failed</span>
              </div>
              <p className="mb-4">{error}</p>
              <div className="bg-white/5 p-4 rounded-xl text-xs space-y-2">
                <p>💡 **Troubleshooting Tips:**</p>
                <ul className="list-disc pl-4 space-y-1 text-slate-400">
                  <li>Ensure your **NEXT_PUBLIC_GEMINI_API_KEY** (or VITE_GEMINI_API_KEY) in `.env` is correct.</li>
                  <li>Try switching to **Gemini Pro (Legacy)** or **Gemini 1.0 Pro**.</li>
                  <li>Check if your API key has access to the selected model in Google AI Studio.</li>
                </ul>
              </div>
            </div>
          )}

          {aiInsights && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Alerts */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-rose-400 font-bold text-sm uppercase tracking-wider">
                  <AlertTriangle size={16} />
                  Critical Alerts
                </div>
                <div className="space-y-3">
                  {aiInsights.alerts.map((item, i) => (
                    <div key={i} className="bg-white/5 border border-white/5 p-4 rounded-2xl text-slate-300 text-sm leading-relaxed">
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Opportunities */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-blue-400 font-bold text-sm uppercase tracking-wider">
                  <Target size={16} />
                  Top Opportunities
                </div>
                <div className="space-y-3">
                  {aiInsights.opportunities.map((item, i) => (
                    <div key={i} className="bg-white/5 border border-white/5 p-4 rounded-2xl text-slate-300 text-sm leading-relaxed">
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Suggestions */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm uppercase tracking-wider">
                  <Lightbulb size={16} />
                  Growth Suggestions
                </div>
                <div className="space-y-3">
                  {aiInsights.suggestions.map((item, i) => (
                    <div key={i} className="bg-white/5 border border-white/5 p-4 rounded-2xl text-slate-300 text-sm leading-relaxed">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {!aiInsights && !loading && !error && (
            <div className="py-12 text-center">
              <p className="text-slate-400 font-medium">Click generate to run AI business analysis on current metrics.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InsightsPanel;
