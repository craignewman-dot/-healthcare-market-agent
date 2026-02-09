
import React from 'react';
import { Sparkles, ArrowRight, Zap, Target, ShieldCheck } from 'lucide-react';
import { StrategicRecommendation } from '../types';

interface Props {
  recommendations: StrategicRecommendation[];
  loading: boolean;
}

const StrategicAdvisor: React.FC<Props> = ({ recommendations, loading }) => {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Expansion': return <Zap className="text-yellow-500" size={18} />;
      case 'Retention': return <ShieldCheck className="text-[#00C2A0]" size={18} />;
      default: return <Target className="text-blue-500" size={18} />;
    }
  };

  const handleRecClick = (rec: StrategicRecommendation) => {
    alert(`Initializing deep dive for: "${rec.title}"\nPriority: ${rec.priority}\nCategory: ${rec.category}`);
  };

  const handlePlanClick = () => {
    alert('Compiling comprehensive Q3 Growth Plan based on current market signals...');
  };

  return (
    <div className="bg-[#002D40] rounded-2xl p-8 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#00C2A0] opacity-5 -mr-20 -mt-20 rounded-full blur-3xl"></div>
      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-6">
          <Sparkles className="text-[#00C2A0]" size={20} />
          <h4 className="text-xl font-bold">Strategic AI Advisor</h4>
          {loading && <span className="text-xs text-[#00C2A0] animate-pulse ml-2 font-mono">ANALYZING MARKET...</span>}
        </div>

        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-24 bg-slate-800 rounded-xl animate-pulse"></div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {recommendations.map((rec, idx) => (
              <div 
                key={idx} 
                onClick={() => handleRecClick(rec)}
                className="group bg-slate-800/40 border border-slate-700/50 hover:border-[#00C2A0]/50 p-5 rounded-xl transition-all hover:translate-x-1 cursor-pointer active:scale-[0.99]"
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    {getCategoryIcon(rec.category)}
                    <span className="text-xs font-bold uppercase tracking-widest text-[#00C2A0]">{rec.category}</span>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                    rec.priority === 'High' ? 'bg-red-500/20 text-red-400' : 'bg-slate-700 text-slate-400'
                  }`}>
                    {rec.priority} Priority
                  </span>
                </div>
                <h5 className="font-bold text-lg mb-1 group-hover:text-[#00C2A0] transition-colors">{rec.title}</h5>
                <p className="text-sm text-slate-400 leading-relaxed mb-3">{rec.description}</p>
                <div className="flex items-center gap-1 text-xs font-bold text-[#00C2A0] opacity-0 group-hover:opacity-100 transition-opacity">
                  VIEW INITIATIVE <ArrowRight size={14} />
                </div>
              </div>
            ))}
          </div>
        )}
        
        <button 
          onClick={handlePlanClick}
          className="w-full mt-6 py-3 bg-[#00C2A0] text-white rounded-xl font-bold text-sm hover:shadow-[0_0_20px_rgba(0,194,160,0.4)] transition-all active:scale-95"
        >
          Generate Q3 Growth Plan
        </button>
      </div>
    </div>
  );
};

export default StrategicAdvisor;
