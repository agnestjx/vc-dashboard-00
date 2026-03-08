import React from 'react';
import Layout from './components/Layout';
import KPICard from './components/KPICard';
import DataTable from './components/DataTable';
import Filters from './components/Filters';
import InsightsPanel from './components/InsightsPanel';
import { RevenueTrendChart, ChannelRevenueChart, ProductRevenueChart } from './components/Charts';
import { useSalesData } from './hooks/useSalesData';
import { Loader2, AlertCircle, TrendingUp, TrendingDown, DollarSign, ShoppingCart, Zap, BarChart3 } from 'lucide-react';

function App() {
  const [activePage, setActivePage] = React.useState('Dashboard');
  const { 
    data, 
    stats, 
    loading, 
    error, 
    filters, 
    filterOptions, 
    updateFilters 
  } = useSalesData();

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center space-y-6">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-blue-100 border-t-blue-600 rounded-2xl animate-spin mx-auto"></div>
            <BarChart3 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-blue-600" size={28} />
          </div>
          <p className="text-slate-500 font-bold tracking-widest uppercase text-xs">Syncing Performance Data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white border border-rose-100 p-10 rounded-[2.5rem] max-w-md w-full text-center shadow-xl shadow-rose-900/5">
          <div className="w-20 h-20 bg-rose-50 rounded-2xl flex items-center justify-center mx-auto mb-8">
            <AlertCircle className="text-rose-500" size={36} />
          </div>
          <h2 className="text-slate-900 font-black text-3xl mb-3 tracking-tight">Sync Failure</h2>
          <p className="text-slate-500 leading-relaxed mb-8 font-medium">
            We couldn't connect to your data source. Please ensure the performance logs are in the correct directory.
          </p>
          <button 
            onClick={() => window.location.reload()}
            className="w-full py-4 bg-slate-900 hover:bg-black text-white font-bold rounded-2xl shadow-lg shadow-slate-900/20 transition-all active:scale-95"
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  return (
    <Layout activePage={activePage} onNavigate={setActivePage}>
      {activePage === 'Dashboard' && (
        <>
          {/* Header Section */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-8">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-blue-600 text-xs font-black uppercase tracking-[0.2em] mb-2 bg-blue-50 w-fit px-3 py-1.5 rounded-lg">
                <BarChart3 size={14} />
                Global Performance
              </div>
              <h2 className="text-5xl font-black text-slate-900 tracking-tight">Intelligence</h2>
              <p className="text-slate-500 text-xl font-medium max-w-2xl leading-relaxed">
                A comprehensive overview of your operational efficiency and channel mix.
              </p>
            </div>
            <div className="flex gap-4">
              <button className="px-6 py-3 bg-white hover:bg-slate-50 text-slate-700 text-sm font-bold rounded-2xl border border-slate-200 shadow-sm transition-all active:scale-95">
                Export Analytics
              </button>
              <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-2xl shadow-xl shadow-blue-600/20 transition-all active:scale-95">
                Share Report
              </button>
            </div>
          </div>

          {/* Filter Section */}
          <Filters 
            filterOptions={filterOptions}
            currentFilters={filters}
            onFilterChange={updateFilters}
          />

          {/* KPI Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <KPICard 
              title="Net Revenue" 
              value={`$${stats.totalRevenue.toLocaleString()}`} 
              icon="DollarSign"
              trend={12.4}
              subtext="Total consolidated revenue"
            />
            <KPICard 
              title="Orders" 
              value={stats.totalOrders.toLocaleString()} 
              icon="ShoppingCart"
              trend={8.2}
              subtext="Total success transactions"
            />
            <KPICard 
              title="Efficiency (ROI)" 
              value={`$${stats.profit.toLocaleString()}`} 
              icon="TrendingUp"
              trend={15.7}
              subtext="Net operational profit margin"
            />
            <KPICard 
              title="AOV" 
              value={`$${stats.aov.toFixed(2)}`} 
              icon="Zap"
              trend={-2.4}
              subtext="Average value per order"
            />
          </div>

          {/* Visualization Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-10">
            <RevenueTrendChart data={data} />
            <div className="grid grid-cols-1 gap-10">
              <ChannelRevenueChart data={data} />
            </div>
          </div>
          
          <div className="grid grid-cols-1 mb-12">
            <ProductRevenueChart data={data} />
          </div>

          {/* Primary Data Section */}
          <div className="grid grid-cols-1 gap-10">
            <DataTable data={data} />
          </div>
        </>
      )}

      {activePage === 'Data Explorer' && (
        <div className="space-y-8">
          <div className="space-y-2">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Raw Performance Logs</h2>
            <p className="text-slate-500 font-medium">Detailed audit trail of all transactions and source channel attribution.</p>
          </div>
          <Filters 
            filterOptions={filterOptions}
            currentFilters={filters}
            onFilterChange={updateFilters}
          />
          <DataTable data={data} />
        </div>
      )}

      {activePage === 'Insights' && (
        <div className="space-y-8">
          <div className="space-y-2">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Deep Intelligence</h2>
            <p className="text-slate-500 font-medium">Cognitive analysis and strategic recommendations powered by Gemini.</p>
          </div>
          <Filters 
            filterOptions={filterOptions}
            currentFilters={filters}
            onFilterChange={updateFilters}
          />
          <InsightsPanel stats={stats} />
        </div>
      )}

      {(activePage === 'Settings' || activePage === 'Help Center') && (
        <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
          <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400">
             <AlertCircle size={32} />
          </div>
          <h2 className="text-2xl font-black text-slate-900">{activePage}</h2>
          <p className="text-slate-500 max-w-xs">This module is currently under development in the architectural roadmap.</p>
        </div>
      )}
    </Layout>
  );
}

export default App;
