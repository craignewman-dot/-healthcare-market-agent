
import React from 'react';
import { ServiceLineData } from '../types';

interface Props {
  serviceLine: ServiceLineData;
}

const CompetitorTable: React.FC<Props> = ({ serviceLine }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-50 flex justify-between items-center">
        <h4 className="text-lg font-bold text-[#002D40]">{serviceLine.name} Market Breakdown</h4>
        <span className="text-xs font-semibold px-2 py-1 bg-blue-50 text-blue-600 rounded">TOP PERFORMER</span>
      </div>
      <table className="w-full text-left">
        <thead className="bg-slate-50 text-slate-400 text-xs font-bold uppercase tracking-widest">
          <tr>
            <th className="px-6 py-4">Institution</th>
            <th className="px-6 py-4">Market Share</th>
            <th className="px-6 py-4">Trend</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {serviceLine.competitors.sort((a, b) => b.share - a.share).map((comp, idx) => (
            <tr key={idx} className="hover:bg-slate-50 transition-colors">
              <td className="px-6 py-4 flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${
                  comp.name === 'Helix System' ? 'bg-[#00C2A0] text-white' : 'bg-slate-100 text-slate-600'
                }`}>
                  {comp.name.charAt(0)}
                </div>
                <span className="font-semibold text-slate-700">{comp.name}</span>
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex-1 bg-slate-100 h-2 rounded-full overflow-hidden w-24">
                    <div 
                      className={`h-full rounded-full ${comp.name === 'Helix System' ? 'bg-[#00C2A0]' : 'bg-slate-400'}`} 
                      style={{ width: `${comp.share}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-bold text-slate-900">{comp.share}%</span>
                </div>
              </td>
              <td className="px-6 py-4">
                <span className={`text-xs font-medium ${idx === 0 ? 'text-emerald-500' : 'text-slate-400'}`}>
                  {idx === 0 ? '↑ Improving' : 'Stable'}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CompetitorTable;
