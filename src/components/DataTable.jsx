import React from 'react';

const DataTable = ({ data }) => {
  if (!data || data.length === 0) return null;

  const headers = Object.keys(data[0]);

  return (
    <div className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm shadow-slate-200/50">
      <div className="px-8 py-6 border-b border-slate-50 flex items-center justify-between">
        <h3 className="text-lg font-bold text-slate-800">Operational Log</h3>
        <span className="text-xs font-bold text-blue-600 px-3 py-1 bg-blue-50 rounded-lg">
          {data.length} Transactions
        </span>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/50">
              {headers.map((header) => (
                <th 
                  key={header} 
                  className="px-8 py-5 text-xs font-bold text-slate-500 uppercase tracking-widest border-b border-slate-100"
                >
                  {header.replace(/_/g, ' ')}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {data.map((row, i) => (
              <tr 
                key={i} 
                className="hover:bg-blue-50/30 transition-colors group"
              >
                {headers.map((header) => (
                  <td 
                    key={`${i}-${header}`} 
                    className="px-8 py-5 text-sm text-slate-600 font-semibold whitespace-nowrap"
                  >
                    {header === 'revenue' || header === 'cost' ? (
                      <span className="text-slate-900 font-bold">${Number(row[header]).toLocaleString()}</span>
                    ) : header === 'orders' ? (
                      <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-lg text-xs font-bold">
                        {row[header]}
                      </span>
                    ) : (
                      row[header]
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataTable;
