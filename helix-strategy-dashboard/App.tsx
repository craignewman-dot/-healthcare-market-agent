
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import KPICard from './components/KPICard';
import ServiceLineChart from './components/ServiceLineChart';
import CompetitorTable from './components/CompetitorTable';
import StrategicAdvisor from './components/StrategicAdvisor';
import Onboarding from './components/Onboarding';
import { MOCK_KPIS, MOCK_SERVICE_LINES } from './constants';
import { StrategicRecommendation, ServiceLineData, SystemInfo } from './types';
import { generateStrategicInsights, discoverHealthSystem } from './services/geminiService';

const App: React.FC = () => {
  const [onboarded, setOnboarded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [systemInfo, setSystemInfo] = useState<SystemInfo | null>(null);
  const [recommendations, setRecommendations] = useState<StrategicRecommendation[]>([]);
  const [serviceLines, setServiceLines] = useState<ServiceLineData[]>(MOCK_SERVICE_LINES);
  const [selectedServiceLine, setSelectedServiceLine] = useState<ServiceLineData>(MOCK_SERVICE_LINES[0]);

  const handleStartDiscovery = async (name: string, website: string) => {
    setLoading(true);
    const info = await discoverHealthSystem(name, website);
    setSystemInfo(info);
    
    const updatedServiceLines = MOCK_SERVICE_LINES.map((sl, idx) => ({
      ...sl,
      name: info.discoveredServiceLines[idx] || sl.name,
      competitors: sl.competitors.map(c => 
        c.name === 'Helix System' ? { ...c, name: info.name } : c
      )
    }));
    
    setServiceLines(updatedServiceLines);
    setSelectedServiceLine(updatedServiceLines[0]);
    
    const insights = await generateStrategicInsights(updatedServiceLines, MOCK_KPIS, info.name);
    setRecommendations(insights);
    
    setLoading(false);
    setOnboarded(true);
  };

  const handlePeriodChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    console.log(`Filtering data for period: ${e.target.value}`);
  };

  if (!onboarded) {
    return <Onboarding onComplete={() => {}} isLoading={loading} onStartDiscovery={handleStartDiscovery} />;
  }

  return (
    <Layout>
      <div className="max-w-[1600px] mx-auto space-y-8">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold text-[#00C2A0] uppercase tracking-widest bg-[#00C2A0]/10 px-2 py-1 rounded">Executive Dashboard</span>
              <span className="text-xs font-medium text-slate-400">ID: {systemInfo?.name.replace(/\s+/g, '-').toLowerCase()}</span>
            </div>
            <h1 className="text-3xl font-bold text-[#002D40]">{systemInfo?.name} Strategic Growth</h1>
            <p className="text-slate-500 mt-1 max-w-2xl">{systemInfo?.marketContext}</p>
          </div>
          <div className="flex items-center gap-2 text-sm shrink-0">
            <span className="text-slate-400 font-medium tracking-wide uppercase">Period:</span>
            <select 
              onChange={handlePeriodChange}
              className="bg-white border border-slate-200 rounded-lg px-3 py-1 font-bold text-[#002D40] focus:outline-none focus:ring-2 focus:ring-[#00C2A0] shadow-sm cursor-pointer transition-all"
            >
              <option>Q2 2024</option>
              <option>Year to Date</option>
              <option>Last 12 Months</option>
            </select>
          </div>
        </div>

        {/* Top KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <KPICard 
            title="Market Share" 
            value={`${MOCK_KPIS.totalMarketShare}%`} 
            trend={2.4} 
            label={`Primary Market Share`} 
          />
          <KPICard 
            title="YoY Growth" 
            value={`${MOCK_KPIS.yoyGrowth}%`} 
            trend={0.8} 
            label="Net Volume Variance" 
          />
          <KPICard 
            title="Patient Experience" 
            value={MOCK_KPIS.patientSatisfaction.toString()} 
            trend={1.2} 
            label="HCAHPS Composite Score" 
          />
          <KPICard 
            title="Market Leakage" 
            value={`${MOCK_KPIS.leakageRate}%`} 
            trend={-4.5} 
            label="Out-of-System Migration" 
            inverse 
          />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Charts Section */}
          <div className="xl:col-span-2 space-y-8">
            <ServiceLineChart data={serviceLines} />
            
            <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                  <h4 className="text-xl font-bold text-[#002D40]">Competitor Drill-down</h4>
                  <p className="text-sm text-slate-400 mt-1">Detailed market capture analysis by service line</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {serviceLines.map((sl) => (
                    <button
                      key={sl.name}
                      onClick={() => setSelectedServiceLine(sl)}
                      className={`px-4 py-2 rounded-lg text-xs font-bold transition-all active:scale-95 ${
                        selectedServiceLine.name === sl.name
                          ? 'bg-[#002D40] text-white shadow-md'
                          : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                      }`}
                    >
                      {sl.name}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                <CompetitorTable serviceLine={selectedServiceLine} />
                <div className="bg-slate-50 p-6 rounded-2xl border border-dashed border-slate-200">
                  <h5 className="font-bold text-[#002D40] mb-4 flex items-center gap-2">
                    <TrendingUp className="text-[#00C2A0]" size={18} />
                    {selectedServiceLine.name} Market Analysis
                  </h5>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-500">Regional Volume</span>
                      <span className="font-bold text-[#002D40]">{selectedServiceLine.totalVolume.toLocaleString()} Discharges</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-500">Captured Revenue</span>
                      <span className="font-bold text-[#002D40]">${(selectedServiceLine.revenue / 1000000).toFixed(1)}M</span>
                    </div>
                    <div className="h-px bg-slate-200"></div>
                    <p className="text-sm text-slate-600 leading-relaxed italic">
                      "Strategic focus on {selectedServiceLine.name.toLowerCase()} in the {systemInfo?.name} footprint suggests high potential for physician recruitment to offset competitor growth."
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Strategic Advisor Panel */}
          <div className="xl:col-span-1">
            <StrategicAdvisor recommendations={recommendations} loading={loading} />
          </div>
        </div>
      </div>
    </Layout>
  );
};

const TrendingUp = ({ className, size }: { className?: string, size?: number }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
    <polyline points="17 6 23 6 23 12"></polyline>
  </svg>
);

export default App;
