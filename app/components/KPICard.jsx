import React from 'react';
import * as Icons from 'lucide-react';

const KPICard = ({ title, value, icon, trend, subtext }) => {
  const Icon = Icons[icon] || Icons.Activity;
  
  return (
    <div className="bg-white border border-slate-100 rounded-3xl p-6 relative overflow-hidden group hover:border-blue-200 hover:shadow-xl hover:shadow-blue-600/5 transition-all duration-300">
      {/* Decorative Gradient */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 blur-3xl rounded-full -mr-16 -mt-16 group-hover:bg-blue-100 transition-colors duration-300"></div>
      
      <div className="flex justify-between items-start mb-6">
        <div className="p-3 bg-blue-50 rounded-2xl text-blue-600 group-hover:bg-blue-100 group-hover:scale-110 transition-all duration-300">
          <Icon size={24} />
        </div>
        {trend && (
          <span className={`text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1 ${
            trend > 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
          }`}>
            {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
          </span>
        )}
      </div>
      
      <div className="relative z-10">
        <h3 className="text-slate-500 text-sm font-semibold mb-1 uppercase tracking-wider">{title}</h3>
        <p className="text-3xl font-extrabold text-slate-900 tracking-tight">{value}</p>
        {subtext && <p className="text-xs text-slate-400 mt-2 font-medium">{subtext}</p>}
      </div>
    </div>
  );
};

export default KPICard;
