import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, AreaChart, Area, PieChart, Pie, Cell 
} from 'recharts';

const COLORS = ['#3b82f6', '#8b5cf6', '#06b6d4', '#4f46e5', '#10b981'];

export const RevenueTrendChart = ({ data }) => {
  // Aggregate revenue by date
  const trendData = React.useMemo(() => {
    const daily = data.reduce((acc, row) => {
      acc[row.date] = (acc[row.date] || 0) + row.revenue;
      return acc;
    }, {});
    
    return Object.entries(daily)
      .map(([date, revenue]) => ({ date, revenue }))
      .sort((a, b) => new Date(a.date) - new Date(b.date));
  }, [data]);

  return (
    <div className="h-[400px] w-full p-8 bg-white border border-slate-100 rounded-3xl shadow-sm shadow-slate-200/50">
      <h3 className="text-lg font-bold text-slate-800 mb-8">Revenue Momentum</h3>
      <ResponsiveContainer width="100%" height="80%">
        <AreaChart data={trendData}>
          <defs>
            <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15}/>
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
          <XAxis 
            dataKey="date" 
            stroke="#94a3b8" 
            fontSize={12} 
            fontWeight={600}
            axisLine={false}
            tickLine={false}
            tickFormatter={(str) => {
              const date = new Date(str);
              return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
            }}
          />
          <YAxis 
            stroke="#94a3b8" 
            fontSize={12} 
            fontWeight={600}
            axisLine={false}
            tickLine={false}
            tickFormatter={(val) => `$${val}`} 
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#ffffff', borderColor: '#f1f5f9', borderRadius: '16px', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
            itemStyle={{ color: '#3b82f6', fontWeight: 700 }}
            labelStyle={{ color: '#64748b', fontWeight: 600, marginBottom: '4px' }}
          />
          <Area 
            type="monotone" 
            dataKey="revenue" 
            stroke="#3b82f6" 
            strokeWidth={4}
            fillOpacity={1} 
            fill="url(#colorRev)" 
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export const ChannelRevenueChart = ({ data }) => {
  const channelData = React.useMemo(() => {
    const channels = data.reduce((acc, row) => {
      acc[row.channel] = (acc[row.channel] || 0) + row.revenue;
      return acc;
    }, {});
    
    return Object.entries(channels)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [data]);

  return (
    <div className="h-[400px] w-full p-8 bg-white border border-slate-100 rounded-3xl shadow-sm shadow-slate-200/50">
      <h3 className="text-lg font-bold text-slate-800 mb-8">Channel Mix</h3>
      <ResponsiveContainer width="100%" height="75%">
        <PieChart>
          <Pie
            data={channelData}
            cx="50%"
            cy="50%"
            innerRadius={70}
            outerRadius={100}
            fill="#8884d8"
            paddingAngle={8}
            dataKey="value"
          >
            {channelData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{ backgroundColor: '#ffffff', borderColor: '#f1f5f9', borderRadius: '16px', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
            formatter={(value) => `$${value.toLocaleString()}`}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-4">
        {channelData.map((entry, index) => (
          <div key={entry.name} className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-tight">{entry.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const ProductRevenueChart = ({ data }) => {
  const productData = React.useMemo(() => {
    const products = data.reduce((acc, row) => {
      acc[row.product] = (acc[row.product] || 0) + row.revenue;
      return acc;
    }, {});
    
    return Object.entries(products)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 5); // Top 5
  }, [data]);

  return (
    <div className="h-[400px] w-full p-8 bg-white border border-slate-100 rounded-3xl shadow-sm shadow-slate-200/50">
      <h3 className="text-lg font-bold text-slate-800 mb-8">Top Assets by Revenue</h3>
      <ResponsiveContainer width="100%" height="80%">
        <BarChart data={productData} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
          <XAxis type="number" hide />
          <YAxis 
            dataKey="name" 
            type="category" 
            stroke="#64748b" 
            fontSize={12} 
            fontWeight={700}
            width={100}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip 
            cursor={{ fill: '#f8fafc' }}
            contentStyle={{ backgroundColor: '#ffffff', borderColor: '#f1f5f9', borderRadius: '16px', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
            formatter={(value) => `$${value.toLocaleString()}`}
          />
          <Bar 
            dataKey="value" 
            radius={[0, 8, 8, 0]} 
            barSize={24}
          >
            {productData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
