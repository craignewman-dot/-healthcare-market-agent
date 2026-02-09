
import React from 'react';
import { 
  ComposedChart, 
  Bar, 
  Line,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell 
} from 'recharts';
import { ServiceLineData } from '../types';
import { COLORS } from '../constants';

interface Props {
  data: ServiceLineData[];
}

const ServiceLineChart: React.FC<Props> = ({ data }) => {
  return (
    <div className="h-[400px] w-full bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h4 className="text-lg font-bold text-[#002D40]">Market Performance by Service Line</h4>
          <p className="text-sm text-slate-400">Market Share (Bars) vs. YoY Growth (Line)</p>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#002D40]"></div>
            <span className="text-xs text-slate-500 font-medium">Market Share (%)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-1 rounded-full bg-[#00C2A0]"></div>
            <span className="text-xs text-slate-500 font-medium">YoY Growth (%)</span>
          </div>
        </div>
      </div>
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 50 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
          <XAxis 
            dataKey="name" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#64748b', fontSize: 11 }} 
            interval={0}
            angle={-25}
            textAnchor="end"
          />
          {/* Primary Y-Axis for Market Share */}
          <YAxis 
            yAxisId="left"
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#64748b', fontSize: 11 }} 
            tickFormatter={(val) => `${val}%`}
          />
          {/* Secondary Y-Axis for Growth */}
          <YAxis 
            yAxisId="right"
            orientation="right"
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#00C2A0', fontSize: 11 }} 
            tickFormatter={(val) => `${val}%`}
          />
          <Tooltip 
            cursor={{ fill: '#f8fafc' }}
            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
          />
          <Bar 
            yAxisId="left"
            dataKey="marketShare" 
            name="Market Share" 
            radius={[6, 6, 0, 0]} 
            barSize={40}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS.primary} fillOpacity={0.9} />
            ))}
          </Bar>
          <Line
            yAxisId="right"
            type="monotone"
            dataKey="growth"
            name="YoY Growth"
            stroke={COLORS.secondary}
            strokeWidth={3}
            dot={{ r: 4, fill: COLORS.secondary, strokeWidth: 2, stroke: '#fff' }}
            activeDot={{ r: 6, strokeWidth: 0 }}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ServiceLineChart;
