import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const FunnelVisualization = ({ funnelData }) => {
  const calculateConversionRate = (current, previous) => {
    if (previous === 0) return 0;
    return ((current / previous) * 100).toFixed(1);
  };

  const dataWithRates = funnelData.map((item, index) => {
    const conversionRate = index === 0 
      ? 100 
      : calculateConversionRate(item.count, funnelData[index - 1].count);
    
    return {
      ...item,
      conversionRate,
      dropOffPercentage: index === 0 ? 0 : calculateConversionRate(item.dropOff, funnelData[index - 1].count)
    };
  });

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  return (
    <div className="bg-white border-2 border-gray-100 rounded-lg shadow-lg p-6">
      <h3 className="text-lg font-semibold mb-4">User Funnel Analysis</h3>
      
      <div className="mb-6">
        <div className="space-y-4">
          {dataWithRates.map((stage, index) => (
            <div key={stage.stage} className="relative">
              <div className="flex justify-between mb-2">
                <span className="font-medium text-gray-700">{stage.stage}</span>
                <span className="text-gray-600">
                  {stage.count} users ({stage.conversionRate}%)
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-8 overflow-hidden">
                <div
                  className="h-full rounded-full flex items-center justify-end px-4 text-white text-sm font-medium transition-all duration-500"
                  style={{
                    width: `${Math.max((stage.count / dataWithRates[0].count) * 100, 5)}%`,
                    backgroundColor: COLORS[index]
                  }}
                >
                  {stage.count > 0 && `${stage.count}`}
                </div>
              </div>
              {stage.dropOff > 0 && index > 0 && (
                <div className="text-xs text-red-500 mt-1">
                  Drop-off: {stage.dropOff} users ({stage.dropOffPercentage}%)
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={funnelData} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis type="number" />
          <YAxis type="category" dataKey="stage" />
          <Tooltip formatter={(value) => `${value} users`} />
          <Bar dataKey="count" fill="#8884d8">
            {funnelData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default FunnelVisualization;