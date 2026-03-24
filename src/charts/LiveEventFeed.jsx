import React, { useState, useMemo } from 'react';

const LiveEventFeed = ({ events }) => {
  const [autoScroll, setAutoScroll] = useState(true);

  const displayEvents = useMemo(() => {
    return [...events].reverse().slice(0, 50);
  }, [events]);

  const getEventColor = (eventType) => {
    const colors = {
      app_opened: 'bg-blue-100 border-blue-400 text-blue-800',
      task_viewed: 'bg-green-100 border-green-400 text-green-800',
      task_created: 'bg-yellow-100 border-yellow-400 text-yellow-800',
      task_completed: 'bg-purple-100 border-purple-400 text-purple-800'
    };
    return colors[eventType] || 'bg-gray-100 border-gray-400 text-gray-800';
  };

  const getEventIcon = (eventType) => {
    const icons = {
      app_opened: '🚀',
      task_viewed: '👁️',
      task_created: '📝',
      task_completed: '✅'
    };
    return icons[eventType] || '📊';
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString();
  };

  return (
    <div className="bg-white border-2 border-gray-100 rounded-lg shadow-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Live Event Feed</h3>
        <button
          onClick={() => setAutoScroll(!autoScroll)}
          className={`px-3 py-1 text-sm rounded-md transition-colors ${
            autoScroll ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700'
          }`}
        >
          {autoScroll ? 'Auto-scroll ON' : 'Auto-scroll OFF'}
        </button>
      </div>
      
      <div className="space-y-3 max-h-96 overflow-y-auto" ref={(el) => {
        if (el && autoScroll) {
          el.scrollTop = el.scrollHeight;
        }
      }}>
        {displayEvents.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            No events to display
          </div>
        ) : (
          displayEvents.map((event, index) => (
            <div
              key={event.id || index}
              className={`border-l-4 p-3 rounded-r-lg ${getEventColor(event.event)} transition-all hover:shadow-md`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{getEventIcon(event.event)}</span>
                  <div>
                    <div className="font-semibold">
                      {event.event.replace('_', ' ').toUpperCase()}
                    </div>
                    <div className="text-sm">
                      {event.user.name} • {event.user.properties.role.toUpperCase()}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-mono">{formatTime(event.timestamp)}</div>
                  <div className="text-xs">
                    {event.user.properties.device.type} • {event.user.properties.plan}
                  </div>
                </div>
              </div>
              {event.properties.task_priority && (
                <div className="mt-2 text-sm">
                  Priority: {event.properties.task_priority} • 
                  Duration: {(event.properties.duration_ms / 1000).toFixed(1)}s
                </div>
              )}
            </div>
          ))
        )}
      </div>
      
      <div className="mt-4 pt-3 border-t border-gray-200 text-sm text-gray-600">
        Showing latest {displayEvents.length} events
      </div>
    </div>
  );
};

export default LiveEventFeed;