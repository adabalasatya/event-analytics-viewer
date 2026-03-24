import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const COLORS = {
  '0-30s': '#10B981',
  '30-60s': '#34D399',
  '1-2min': '#6EE7B7',
  '2-5min': '#FCD34D',
  '5-10min': '#F59E0B',
  '10-30min': '#F97316',
  '>30min': '#EF4444'
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-white px-4 py-2 shadow-lg rounded-lg border border-gray-200">
        <p className="text-sm font-semibold text-gray-900 mb-1">{label}</p>
        <p className="text-sm text-gray-600">
          Sessions: <span className="font-medium text-indigo-600">{data.count}</span>
        </p>
        {data.percentage && (
          <p className="text-sm text-gray-600">
            Percentage: <span className="font-medium">{data.percentage}%</span>
          </p>
        )}
      </div>
    );
  }
  return null;
};

const SessionDurationDistribution = ({ events, className = '' }) => {
  const sessionData = useMemo(() => {
    if (!events?.length) {
      return {
        distribution: [],
        totalSessions: 0,
        averageDuration: 0,
        medianDuration: 0,
        longestSession: 0,
        shortestSession: 0
      };
    }

    // Sort events by timestamp for each user
    const eventsByUser = new Map();
    
    events.forEach(event => {
      if (!event?.user?.id || !event?.timestamp) return;
      
      const userId = event.user.id;
      if (!eventsByUser.has(userId)) {
        eventsByUser.set(userId, []);
      }
      eventsByUser.get(userId).push({
        ...event,
        timestamp: new Date(event.timestamp)
      });
    });

    // Sort events chronologically for each user
    for (const [userId, userEvents] of eventsByUser) {
      userEvents.sort((a, b) => a.timestamp - b.timestamp);
      console.log(userId)
    }

    // Session timeout threshold (30 minutes)
    const SESSION_TIMEOUT = 30 * 60 * 1000;
    const sessions = [];
    const durations = [];

    for (const [userId, userEvents] of eventsByUser) {
      let currentSession = {
        startTime: userEvents[0].timestamp,
        endTime: userEvents[0].timestamp,
        events: [userEvents[0]],
        userId
      };
      
      for (let i = 1; i < userEvents.length; i++) {
        const currentEvent = userEvents[i];
        const timeDiff = currentEvent.timestamp - currentSession.endTime;
        
        if (timeDiff <= SESSION_TIMEOUT) {
          // Continue current session
          currentSession.endTime = currentEvent.timestamp;
          currentSession.events.push(currentEvent);
        } else {
          // End current session and start new one
          sessions.push(currentSession);
          currentSession = {
            startTime: currentEvent.timestamp,
            endTime: currentEvent.timestamp,
            events: [currentEvent],
            userId
          };
        }
      }
      // Push the last session
      if (currentSession.events.length > 0) {
        sessions.push(currentSession);
      }
    }
    
    // Calculate session durations in seconds
    sessions.forEach(session => {
      const duration = (session.endTime - session.startTime) / 1000;
      if (duration > 0) {
        durations.push({
          duration,
          events: session.events.length,
          userId: session.userId
        });
      }
    });

    // Sort durations for median calculation
    const sortedDurations = [...durations].sort((a, b) => a.duration - b.duration);
    
    // Calculate statistics
    const totalSessions = durations.length;
    const totalDuration = durations.reduce((sum, d) => sum + d.duration, 0);
    const averageDuration = totalSessions > 0 ? totalDuration / totalSessions : 0;
    const medianDuration = totalSessions > 0 
      ? sortedDurations[Math.floor(totalSessions / 2)].duration 
      : 0;
    const longestSession = totalSessions > 0 ? sortedDurations[sortedDurations.length - 1].duration : 0;
    const shortestSession = totalSessions > 0 ? sortedDurations[0].duration : 0;
    
    // Create distribution buckets
    const buckets = {
      '0-30s': { count: 0, min: 0, max: 30 },
      '30-60s': { count: 0, min: 30, max: 60 },
      '1-2min': { count: 0, min: 60, max: 120 },
      '2-5min': { count: 0, min: 120, max: 300 },
      '5-10min': { count: 0, min: 300, max: 600 },
      '10-30min': { count: 0, min: 600, max: 1800 },
      '>30min': { count: 0, min: 1800, max: Infinity }
    };
    
    durations.forEach(({ duration }) => {
      if (duration < 30) buckets['0-30s'].count++;
      else if (duration < 60) buckets['30-60s'].count++;
      else if (duration < 120) buckets['1-2min'].count++;
      else if (duration < 300) buckets['2-5min'].count++;
      else if (duration < 600) buckets['5-10min'].count++;
      else if (duration < 1800) buckets['10-30min'].count++;
      else buckets['>30min'].count++;
    });
    
    const distribution = Object.entries(buckets).map(([range, data]) => ({
      range,
      count: data.count,
      percentage: totalSessions > 0 ? Math.round((data.count / totalSessions) * 100) : 0,
      minDuration: data.min,
      maxDuration: data.max === Infinity ? '∞' : data.max
    }));
    
    return {
      distribution,
      totalSessions,
      averageDuration: Math.round(averageDuration),
      medianDuration: Math.round(medianDuration),
      longestSession: Math.round(longestSession),
      shortestSession: Math.round(shortestSession),
      totalEvents: events.length
    };
  }, [events]);

  const formatDuration = (seconds) => {
    if (seconds < 60) return `${Math.round(seconds)}s`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ${Math.round(seconds % 60)}s`;
    return `${Math.floor(seconds / 3600)}h ${Math.floor((seconds % 3600) / 60)}m`;
  };

  if (!events?.length) {
    return (
      <div className={`bg-white border border-gray-200 rounded-xl shadow-sm p-6 ${className}`}>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Session Duration Distribution</h3>
        <div className="flex items-center justify-center h-64 text-gray-400">
          No event data available
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white border border-gray-200 rounded-xl shadow-sm p-6 ${className}`}>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Session Duration Distribution</h3>
        <div className="px-3 py-1 bg-indigo-50 rounded-lg">
          <span className="text-sm text-indigo-600 font-medium">
            Total Sessions: {sessionData.totalSessions}
          </span>
        </div>
      </div>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-gray-50 rounded-lg p-3">
          <p className="text-xs text-gray-500 mb-1">Avg Duration</p>
          <p className="text-lg font-semibold text-gray-900">
            {formatDuration(sessionData.averageDuration)}
          </p>
        </div>
        <div className="bg-gray-50 rounded-lg p-3">
          <p className="text-xs text-gray-500 mb-1">Median Duration</p>
          <p className="text-lg font-semibold text-gray-900">
            {formatDuration(sessionData.medianDuration)}
          </p>
        </div>
        <div className="bg-gray-50 rounded-lg p-3">
          <p className="text-xs text-gray-500 mb-1">Longest Session</p>
          <p className="text-lg font-semibold text-gray-900">
            {formatDuration(sessionData.longestSession)}
          </p>
        </div>
        <div className="bg-gray-50 rounded-lg p-3">
          <p className="text-xs text-gray-500 mb-1">Shortest Session</p>
          <p className="text-lg font-semibold text-gray-900">
            {formatDuration(sessionData.shortestSession)}
          </p>
        </div>
      </div>
      
      {/* Chart */}
      <div style={{ width: '100%', height: 320 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart 
            data={sessionData.distribution}
            margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis 
              dataKey="range" 
              tick={{ fontSize: 12, fill: '#6B7280' }}
              axisLine={{ stroke: '#E5E7EB' }}
              angle={-15}
              textAnchor="end"
              height={60}
            />
            <YAxis 
              tick={{ fontSize: 12, fill: '#6B7280' }}
              axisLine={{ stroke: '#E5E7EB' }}
              label={{ 
                value: 'Number of Sessions', 
                angle: -90, 
                position: 'insideLeft',
                style: { fontSize: 12, fill: '#6B7280' }
              }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar 
              dataKey="count" 
              radius={[4, 4, 0, 0]}
              className="transition-opacity hover:opacity-80"
            >
              {sessionData.distribution.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={COLORS[entry.range] || '#8884D8'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      
      {/* Legend */}
      <div className="mt-4 flex flex-wrap gap-3 justify-center">
        {sessionData.distribution.map((item, index) => (
          item.count > 0 && (
            <div key={index} className="flex items-center gap-1.5">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: COLORS[item.range] || '#8884D8' }}
              />
              <span className="text-xs text-gray-600">
                {item.range}: {item.count} ({item.percentage}%)
              </span>
            </div>
          )
        ))}
      </div>
      
      {/* Insights */}
      {sessionData.totalSessions > 0 && (
        <div className="mt-6 p-4 bg-linear-to-r from-indigo-50 to-purple-50 rounded-lg">
          <h4 className="text-sm font-semibold text-gray-700 mb-2">Key Insights</h4>
          <div className="space-y-1 text-sm text-gray-600">
            <p>• Most sessions last <span className="font-semibold text-indigo-600">
              {sessionData.distribution.reduce((max, item) => 
                item.count > max.count ? item : max, sessionData.distribution[0]
              ).range}
            </span> duration</p>
            <p>• Average session duration: <span className="font-semibold">
              {formatDuration(sessionData.averageDuration)}
            </span></p>
            <p>• {sessionData.distribution[0]?.count > 0 && (
              `${Math.round((sessionData.distribution[0].count / sessionData.totalSessions) * 100)}% of sessions are under 30 seconds`
            )}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default SessionDurationDistribution;