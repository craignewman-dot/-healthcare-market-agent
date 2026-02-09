
import React, { useState } from 'react';
import { Search, Building2, Globe, ArrowRight, Loader2 } from 'lucide-react';
import { SystemInfo } from '../types';

interface OnboardingProps {
  onComplete: (info: SystemInfo) => void;
  isLoading: boolean;
  onStartDiscovery: (name: string, website: string) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete, isLoading, onStartDiscovery }) => {
  const [name, setName] = useState('');
  const [website, setWebsite] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name) {
      onStartDiscovery(name, website);
    }
  };

  return (
    <div className="min-h-screen bg-[#002D40] flex items-center justify-center p-6 overflow-hidden relative">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#00C2A0] opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 -right-48 w-[600px] h-[600px] bg-[#005A70] opacity-10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-xl w-full relative z-10">
        <div className="flex items-center gap-3 mb-12 justify-center">
          <div className="w-12 h-12 bg-[#00C2A0] rounded-xl flex items-center justify-center font-bold text-white text-2xl shadow-lg">H</div>
          <span className="text-3xl font-bold tracking-tight text-white">HELIX STRATEGY</span>
        </div>

        <div className="bg-white rounded-3xl p-10 shadow-2xl">
          <div className="mb-8 text-center">
            <h1 className="text-2xl font-bold text-[#002D40] mb-2">Welcome, Leader</h1>
            <p className="text-slate-500">Configure your strategic dashboard by identifying your health system. Our AI will research your market presence automatically.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#002D40] uppercase tracking-wider ml-1">Health System Name</label>
              <div className="relative">
                <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Mayo Clinic, HCA Healthcare" 
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#00C2A0] focus:border-transparent transition-all"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-[#002D40] uppercase tracking-wider ml-1">Website URL (Optional)</label>
              <div className="relative">
                <Globe className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input 
                  type="url" 
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  placeholder="https://www.yourhealthsystem.org" 
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#00C2A0] focus:border-transparent transition-all"
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={isLoading || !name}
              className={`w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-lg ${
                isLoading 
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                : 'bg-[#00C2A0] text-white hover:bg-[#00A085] active:scale-[0.98]'
              }`}
            >
              {isLoading ? (
                <>
                  <Loader2 size={24} className="animate-spin" />
                  Analyzing Market Presence...
                </>
              ) : (
                <>
                  Initialize Dashboard
                  <ArrowRight size={20} />
                </>
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-xs text-slate-400 leading-relaxed">
            By initializing, Helix Strategy AI will leverage public record data to populate market share trends and competitor dynamics for your specific region.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
