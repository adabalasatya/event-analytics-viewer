import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const COLORS = {
  role: ['#6366F1', '#8B5CF6', '#EC4899', '#F59E0B', '#10B981'],
  plan: ['#3B82F6', '#06B6D4', '#EF4444', '#8B5CF6', '#F59E0B'],
  device: ['#10B981', '#F59E0B', '#EF4444', '#6366F1']
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white px-3 py-2 shadow-lg rounded-lg border border-gray-200">
        <p className="text-sm font-semibold text-gray-900">{label}</p>
        <p className="text-sm text-gray-600">
          Count: <span className="font-medium">{payload[0].value}</span>
        </p>
        {payload[0].payload.percentage && (
          <p className="text-sm text-gray-600">
            Percentage: <span className="font-medium">{payload[0].payload.percentage}%</span>
          </p>
        )}
      </div>
    );
  }
  return null;
};

const UserSegmentation = ({ events, className = '' }) => {
  const segmentationData = useMemo(() => {
    if (!events?.length) {
      return {
        byRole: [],
        byPlan: [],
        byDevice: [],
        totalUsers: 0
      };
    }

    const roleCounts = {};
    const planCounts = {};
    const deviceCounts = {};
    const uniqueUsers = new Map();

    events.forEach(event => {
      if (!event?.user?.id) return;
      
      const userId = event.user.id;
      if (!uniqueUsers.has(userId)) {
        uniqueUsers.set(userId, {
          role: event.user.properties?.role,
          plan: event.user.properties?.plan,
          device: event.user.properties?.device?.type
        });
      }
    });

    for (const user of uniqueUsers.values()) {
      if (user.role) roleCounts[user.role] = (roleCounts[user.role] || 0) + 1;
      if (user.plan) planCounts[user.plan] = (planCounts[user.plan] || 0) + 1;
      if (user.device) deviceCounts[user.device] = (deviceCounts[user.device] || 0) + 1;
    }

    const totalUsers = uniqueUsers.size;

    const formatData = (counts) => {
      return Object.entries(counts)
        .map(([name, value]) => ({
          name: name.toUpperCase(),
          value,
          percentage: totalUsers ? Math.round((value / totalUsers) * 100) : 0
        }))
        .sort((a, b) => b.value - a.value);
    };

    return {
      byRole: formatData(roleCounts),
      byPlan: formatData(planCounts),
      byDevice: formatData(deviceCounts),
      totalUsers
    };
  }, [events]);

  const renderPieChart = (data, title, colorPalette) => {
    if (!data.length) {
      return (
        <div className="bg-gray-50 rounded-lg p-4 h-full min-h-70 flex items-center justify-center">
          <p className="text-gray-400 text-sm">No data available</p>
        </div>
      );
    }

    return (
      <div className="bg-gray-50 rounded-lg p-4 h-full">
        <div className="flex justify-between items-center mb-2">
          <h4 className="text-sm font-semibold text-gray-700">{title}</h4>
          <span className="text-xs text-gray-500">
            Total: {data.reduce((sum, item) => sum + item.value, 0)}
          </span>
        </div>
        <div style={{ width: '100%', height: 240, position: 'relative' }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => {
                  const percentage = (percent * 100).toFixed(0);
                  // Only show labels for larger segments to avoid clutter
                  if (percentage < 10) return '';
                  return `${name}`;
                }}
                outerRadius={80}
                innerRadius={0}
                fill="#8884d8"
                dataKey="value"
                paddingAngle={2}
              >
                {data.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={colorPalette[index % colorPalette.length]}
                    className="transition-opacity hover:opacity-80 cursor-pointer"
                  />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        {/* Legend */}
        <div className="mt-3 flex flex-wrap gap-2 justify-center">
          {data.map((item, index) => (
            <div key={index} className="flex items-center gap-1.5">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: colorPalette[index % colorPalette.length] }}
              />
              <span className="text-xs text-gray-600">
                {item.name}: {item.percentage}%
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderBarChart = (data, title, color) => {
    if (!data.length) {
      return (
        <div className="bg-gray-50 rounded-lg p-4 h-full min-h-70 flex items-center justify-center">
          <p className="text-gray-400 text-sm">No data available</p>
        </div>
      );
    }

    return (
      <div className="bg-gray-50 rounded-lg p-4 h-full">
        <div className="flex justify-between items-center mb-2">
          <h4 className="text-sm font-semibold text-gray-700">{title}</h4>
          <span className="text-xs text-gray-500">
            Total: {data.reduce((sum, item) => sum + item.value, 0)}
          </span>
        </div>
        <div style={{ width: '100%', height: 240 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart 
              data={data}
              margin={{ top: 10, right: 10, left: 10, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis 
                dataKey="name" 
                tick={{ fontSize: 11, fill: '#6B7280' }}
                axisLine={{ stroke: '#E5E7EB' }}
                interval={0}
                angle={0}
                textAnchor="middle"
              />
              <YAxis 
                tick={{ fontSize: 11, fill: '#6B7280' }}
                axisLine={{ stroke: '#E5E7EB' }}
                allowDecimals={false}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar 
                dataKey="value" 
                fill={color}
                radius={[4, 4, 0, 0]}
                className="transition-opacity hover:opacity-80"
                label={{ 
                  position: 'top', 
                  fontSize: 11,
                  fill: '#374151',
                  formatter: (value) => value
                }}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
        {/* Legend for bar chart */}
        <div className="mt-3 flex flex-wrap gap-2 justify-center">
          {data.map((item, index) => (
            <div key={index} className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
              <span className="text-xs text-gray-600">
                {item.name}: {item.percentage}%
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  if (!events?.length) {
    return (
      <div className={`bg-white border border-gray-200 rounded-xl shadow-sm p-6 ${className}`}>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">User Segmentation</h3>
        <div className="flex items-center justify-center h-64 text-gray-400">
          No event data available
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white border border-gray-200 rounded-xl shadow-sm p-6 ${className}`}>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900">User Segmentation</h3>
        <div className="px-3 py-1 bg-indigo-50 rounded-lg">
          <span className="text-sm text-indigo-600 font-medium">
            Total Users: {segmentationData.totalUsers}
          </span>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* By Role Section */}
        <div className="min-w-0">
          {renderPieChart(segmentationData.byRole, 'By Role', COLORS.role)}
        </div>
        
        {/* By Plan Section */}
        <div className="min-w-0">
          {renderPieChart(segmentationData.byPlan, 'By Plan', COLORS.plan)}
        </div>
        
        {/* By Device Section */}
        <div className="min-w-0">
          {renderBarChart(segmentationData.byDevice, 'By Device', COLORS.device[0])}
        </div>
      </div>

      {/* Summary Stats */}
      {segmentationData.totalUsers > 0 && (
        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {segmentationData.byRole[0] && (
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-500 mb-1">Most Common Role</p>
                <p className="text-sm font-semibold text-gray-900">
                  {segmentationData.byRole[0].name} 
                  <span className="text-indigo-600 ml-1">
                    ({segmentationData.byRole[0].percentage}%)
                  </span>
                </p>
              </div>
            )}
            {segmentationData.byPlan[0] && (
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-500 mb-1">Most Common Plan</p>
                <p className="text-sm font-semibold text-gray-900">
                  {segmentationData.byPlan[0].name}
                  <span className="text-indigo-600 ml-1">
                    ({segmentationData.byPlan[0].percentage}%)
                  </span>
                </p>
              </div>
            )}
            {segmentationData.byDevice[0] && (
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-500 mb-1">Most Common Device</p>
                <p className="text-sm font-semibold text-gray-900">
                  {segmentationData.byDevice[0].name}
                  <span className="text-indigo-600 ml-1">
                    ({segmentationData.byDevice[0].percentage}%)
                  </span>
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default UserSegmentation;