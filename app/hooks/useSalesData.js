import { useState, useEffect, useMemo } from 'react';
import { loadSalesData } from '../../lib/utils/dataLoader';

export const useSalesData = () => {
  const [rawData, setRawData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Filter state
  const [filters, setFilters] = useState({
    channel: 'All Channels',
    product: 'All Products',
    startDate: '',
    endDate: '',
  });

  useEffect(() => {
    loadSalesData()
      .then(data => {
        setRawData(data);
        if (data.length > 0) {
          const dates = data.map(d => d.date).sort();
          setFilters(prev => ({
            ...prev,
            startDate: dates[0],
            endDate: dates[dates.length - 1]
          }));
        }
      })
      .catch(setError)
      .finally(() => setLoading(false));
  }, []);

  // Get unique values for filters
  const filterOptions = useMemo(() => {
    const channels = ['All Channels', ...new Set(rawData.map(item => item.channel))];
    const products = ['All Products', ...new Set(rawData.map(item => item.product))];
    return { channels, products };
  }, [rawData]);

  // Apply filters
  const data = useMemo(() => {
    return rawData.filter(item => {
      const channelMatch = filters.channel === 'All Channels' || item.channel === filters.channel;
      const productMatch = filters.product === 'All Products' || item.product === filters.product;
      const dateMatch = (!filters.startDate || item.date >= filters.startDate) && 
                       (!filters.endDate || item.date <= filters.endDate);
      return channelMatch && productMatch && dateMatch;
    });
  }, [rawData, filters]);

  const stats = useMemo(() => {
    if (!data.length) return { 
      totalRevenue: 0, totalOrders: 0, profit: 0, aov: 0, count: 0,
      insights: { bestProduct: '-', bestChannel: '-', highestRevenueDay: '-', bestConversionChannel: '-' }
    };

    const totalRevenue = data.reduce((sum, row) => sum + (row.revenue || 0), 0);
    const totalOrders = data.reduce((sum, row) => sum + (row.orders || 0), 0);
    const totalCost = data.reduce((sum, row) => sum + (row.cost || 0), 0);
    const profit = totalRevenue - totalCost;
    const aov = totalOrders > 0 ? totalRevenue / totalOrders : 0;

    // Static Insights Calculation
    const productRev = data.reduce((acc, r) => { acc[r.product] = (acc[r.product] || 0) + r.revenue; return acc; }, {});
    const bestProduct = Object.entries(productRev).sort((a, b) => b[1] - a[1])[0]?.[0] || '-';

    const channelRev = data.reduce((acc, r) => { acc[r.channel] = (acc[r.channel] || 0) + r.revenue; return acc; }, {});
    const bestChannel = Object.entries(channelRev).sort((a, b) => b[1] - a[1])[0]?.[0] || '-';

    const dateRev = data.reduce((acc, r) => { acc[r.date] = (acc[r.date] || 0) + r.revenue; return acc; }, {});
    const highestRevenueDay = Object.entries(dateRev).sort((a, b) => b[1] - a[1])[0]?.[0] || '-';

    // Best Conversion Channel (Orders / Total Rows for that channel in this subset)
    const channelPerformance = data.reduce((acc, r) => {
      if (!acc[r.channel]) acc[r.channel] = { orders: 0, count: 0 };
      acc[r.channel].orders += r.orders;
      acc[r.channel].count += 1;
      return acc;
    }, {});
    const bestConversionChannel = Object.entries(channelPerformance)
      .map(([name, p]) => ({ name, rate: p.orders / p.count }))
      .sort((a, b) => b.rate - a.rate)[0]?.name || '-';

    return {
      totalRevenue,
      totalOrders,
      profit,
      aov,
      count: data.length,
      insights: { bestProduct, bestChannel, highestRevenueDay, bestConversionChannel }
    };
  }, [data]);

  const updateFilters = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  return { data, stats, loading, error, filters, filterOptions, updateFilters };
};
