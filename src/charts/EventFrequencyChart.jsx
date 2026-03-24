import React, { useState, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const EventFrequencyChart = ({ events }) => {
  const [selectedEvents, setSelectedEvents] = useState(['app_opened', 'task_viewed', 'task_created', 'task_completed']);

  const data = useMemo(() => {
    const eventCounts = new Map();
    
    events.forEach(event => {
      const date = event.timestamp.split('T')[0];
      if (!eventCounts.has(date)) {
        eventCounts.set(date, {
          date,
          app_opened: 0,
          task_viewed: 0,
          task_created: 0,
          task_completed: 0
        });
      }
      
      const dayData = eventCounts.get(date);
      dayData[event.event] = (dayData[event.event] || 0) + 1;
    });
    
    return Array.from(eventCounts.values()).sort((a, b) => a.date.localeCompare(b.date));
  }, [events]);

  const toggleEvent = (eventType) => {
    if (selectedEvents.includes(eventType)) {
      setSelectedEvents(selectedEvents.filter(e => e !== eventType));
    } else {
      setSelectedEvents([...selectedEvents, eventType]);
    }
  };

  const eventColors = {
    app_opened: '#0088FE',
    task_viewed: '#00C49F',
    task_created: '#FFBB28',
    task_completed: '#FF8042'
  };

  const eventLabels = {
    app_opened: 'App Opened',
    task_viewed: 'Task Viewed',
    task_created: 'Task Created',
    task_completed: 'Task Completed'
  };

  return (
    <div className="bg-white border-2 border-gray-100 rounded-lg shadow-lg  p-6">
      <h3 className="text-lg font-semibold mb-4">Event Frequency Over Time</h3>
      
      <div className="mb-4 flex flex-wrap gap-2">
        {Object.keys(eventColors).map(eventType => (
          <button
            key={eventType}
            onClick={() => toggleEvent(eventType)}
            className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
              selectedEvents.includes(eventType)
                ? 'text-white'
                : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
            }`}
            style={selectedEvents.includes(eventType) ? { backgroundColor: eventColors[eventType] } : {}}
          >
            {eventLabels[eventType]}
          </button>
        ))}
      </div>
      
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Legend />
          {selectedEvents.includes('app_opened') && (
            <Line type="monotone" dataKey="app_opened" stroke={eventColors.app_opened} name="App Opened" />
          )}
          {selectedEvents.includes('task_viewed') && (
            <Line type="monotone" dataKey="task_viewed" stroke={eventColors.task_viewed} name="Task Viewed" />
          )}
          {selectedEvents.includes('task_created') && (
            <Line type="monotone" dataKey="task_created" stroke={eventColors.task_created} name="Task Created" />
          )}
          {selectedEvents.includes('task_completed') && (
            <Line type="monotone" dataKey="task_completed" stroke={eventColors.task_completed} name="Task Completed" />
          )}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default EventFrequencyChart;