
import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string;
  trend: number;
  label: string;
  inverse?: boolean;
}

const KPICard: React.FC<KPICardProps> = ({ title, value, trend, label, inverse = false }) => {
  const isPositive = trend > 0;
  const isGood = inverse ? !isPositive : isPositive;

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
      <p className="text-sm font-medium text-slate-500 mb-2 uppercase tracking-wider">{title}</p>
      <div className="flex items-end justify-between">
        <div>
          <h3 className="text-3xl font-bold text-[#002D40]">{value}</h3>
          <p className="text-xs text-slate-400 mt-1">{label}</p>
        </div>
        <div className={`flex items-center px-2 py-1 rounded-full text-xs font-bold ${
          isGood ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
        }`}>
          {isPositive ? <ArrowUpRight size={14} className="mr-1" /> : <ArrowDownRight size={14} className="mr-1" />}
          {Math.abs(trend)}%
        </div>
      </div>
    </div>
  );
};

export default KPICard;
