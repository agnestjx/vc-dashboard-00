import React from 'react';
import { Filter, ChevronDown } from 'lucide-react';

const Filters = ({ filterOptions, currentFilters, onFilterChange }) => {
  return (
    <div className="flex flex-col md:flex-row items-center gap-4 bg-white p-4 border border-slate-100 rounded-3xl shadow-sm mb-10 overflow-x-auto no-scrollbar">
      <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-2xl mr-2">
        <Filter size={18} />
        <span className="text-sm font-bold uppercase tracking-wider">Filters</span>
      </div>

      {/* Channel Filter */}
      <div className="flex flex-col gap-1 min-w-[180px] w-full md:w-auto">
        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Channel</label>
        <div className="relative group">
          <select 
            value={currentFilters.channel}
            onChange={(e) => onFilterChange({ channel: e.target.value })}
            className="w-full appearance-none bg-slate-50/50 border border-slate-100 text-slate-700 text-sm font-bold py-3 pl-4 pr-10 rounded-2xl hover:bg-slate-50 hover:border-blue-200 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500"
          >
            {filterOptions.channels.map(channel => (
              <option key={channel} value={channel}>{channel}</option>
            ))}
          </select>
          <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-blue-500 transition-colors pointer-events-none" size={16} />
        </div>
      </div>

      {/* Product Filter */}
      <div className="flex flex-col gap-1 min-w-[200px] w-full md:w-auto">
        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Product</label>
        <div className="relative group">
          <select 
            value={currentFilters.product}
            onChange={(e) => onFilterChange({ product: e.target.value })}
            className="w-full appearance-none bg-slate-50/50 border border-slate-100 text-slate-700 text-sm font-bold py-3 pl-4 pr-10 rounded-2xl hover:bg-slate-50 hover:border-blue-200 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500"
          >
            {filterOptions.products.map(product => (
              <option key={product} value={product}>{product}</option>
            ))}
          </select>
          <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-blue-500 transition-colors pointer-events-none" size={16} />
        </div>
      </div>

      {/* Date Range Filters */}
      <div className="flex flex-col gap-1 w-full md:w-auto">
        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">From Date</label>
        <input 
          type="date"
          value={currentFilters.startDate}
          onChange={(e) => onFilterChange({ startDate: e.target.value })}
          className="w-full bg-slate-50/50 border border-slate-100 text-slate-700 text-sm font-bold py-3 px-4 rounded-2xl hover:bg-slate-50 hover:border-blue-200 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500"
        />
      </div>

      <div className="flex flex-col gap-1 w-full md:w-auto">
        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">To Date</label>
        <input 
          type="date"
          value={currentFilters.endDate}
          onChange={(e) => onFilterChange({ endDate: e.target.value })}
          className="w-full bg-slate-50/50 border border-slate-100 text-slate-700 text-sm font-bold py-3 px-4 rounded-2xl hover:bg-slate-50 hover:border-blue-200 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500"
        />
      </div>

      <button 
        onClick={() => onFilterChange({ channel: 'All Channels', product: 'All Products' })}
        className="ml-auto px-6 py-3 text-slate-400 hover:text-rose-500 text-sm font-bold transition-colors"
      >
        Clear Analytics
      </button>
    </div>
  );
};

export default Filters;
