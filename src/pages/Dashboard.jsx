import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import EventFilters from '../components/EventFilters';
import EventFrequencyChart from '../charts/EventFrequencyChart';
import FunnelVisualization from '../charts/FunnelVisualization';
import UserSegmentation from '../charts/UserSegmentation';
import SessionDurationDistribution from '../charts/SessionDurationDistribution';
import LiveEventFeed from '../charts/LiveEventFeed';

const Dashboard = () => {
  const [events, setEvents] = useState([]);
  const [filters, setFilters] = useState({
    dateRange: { start: '', end: '' },
    eventType: '',
    userRole: '',
    userPlan: '',
    deviceType: ''
  });

  useEffect(() => {
    (async () => {
      try {
        const response = await axios.get('http://localhost:3001/events');
        setEvents(response.data);
      } catch (error) {
        console.error('Error fetching events:', error);
      }
    })();
  }, []);

  const filteredEvents = useMemo(() => {
    let filtered = [...events];

    // Date range filter
    if (filters.dateRange.start && filters.dateRange.end) {
      const startDate = new Date(filters.dateRange.start);
      const endDate = new Date(filters.dateRange.end);
      endDate.setHours(23, 59, 59, 999);
      
      filtered = filtered.filter(event => {
        const eventDate = new Date(event.timestamp);
        return eventDate >= startDate && eventDate <= endDate;
      });
    }

    // Event type filter
    if (filters.eventType) {
      filtered = filtered.filter(event => event.event === filters.eventType);
    }

    // User role filter
    if (filters.userRole) {
      filtered = filtered.filter(event => event.user.properties.role === filters.userRole);
    }

    // User plan filter
    if (filters.userPlan) {
      filtered = filtered.filter(event => event.user.properties.plan === filters.userPlan);
    }

    // Device type filter
    if (filters.deviceType) {
      filtered = filtered.filter(event => event.user.properties.device.type === filters.deviceType);
    }

    return filtered;
  }, [events, filters]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  // Calculate funnel data based on filtered events
  const funnelData = useMemo(() => {
    const userJourneys = new Map();
    
    filteredEvents.forEach(event => {
      const userId = event.user.id;
      if (!userJourneys.has(userId)) {
        userJourneys.set(userId, []);
      }
      userJourneys.get(userId).push(event);
    });
    
    // Sort events by timestamp for each user
    for (let [_userId, userEvents] of userJourneys) {
      userEvents.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
    }
    
    // Count users at each stage
    const stageCounts = {
      app_opened: 0,
      task_viewed: 0,
      task_created: 0,
      task_completed: 0
    };
    
    for (let [_userId, userEvents] of userJourneys) {
      let hasOpened = false;
      let hasViewed = false;
      let hasCreated = false;
      let hasCompleted = false;
      
      for (let event of userEvents) {
        if (event.event === 'app_opened') hasOpened = true;
        if (event.event === 'task_viewed') hasViewed = true;
        if (event.event === 'task_created') hasCreated = true;
        if (event.event === 'task_completed') hasCompleted = true;
      }
      
      if (hasOpened) stageCounts.app_opened++;
      if (hasViewed) stageCounts.task_viewed++;
      if (hasCreated) stageCounts.task_created++;
      if (hasCompleted) stageCounts.task_completed++;
    }
    
    return [
      { stage: 'App Opened', count: stageCounts.app_opened, dropOff: 0 },
      { stage: 'Task Viewed', count: stageCounts.task_viewed, dropOff: stageCounts.app_opened - stageCounts.task_viewed },
      { stage: 'Task Created', count: stageCounts.task_created, dropOff: stageCounts.task_viewed - stageCounts.task_created },
      { stage: 'Task Completed', count: stageCounts.task_completed, dropOff: stageCounts.task_created - stageCounts.task_completed }
    ];
  }, [filteredEvents]);

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <div className="grow container mx-auto px-4 py-8">
        <h1 className="text-3xl text-center font-bold text-gray-800 mb-2">
          Event Analytics Viewer
        </h1>
        <p className="text-gray-600 text-center mb-8">Real-time user event tracking and analytics</p>
        
        <EventFilters filters={filters} onFilterChange={handleFilterChange} events={events} />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          <EventFrequencyChart events={filteredEvents} />
          <FunnelVisualization funnelData={funnelData} />
          <UserSegmentation events={filteredEvents} />
          <SessionDurationDistribution events={filteredEvents} />
        </div>
        
        <div className="mt-6">
          <LiveEventFeed events={filteredEvents} />
        </div>
      </div>

      <footer className="bg-white border-t border-gray-200 py-4 mt-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-600">
            Event Analytics Dashboard | Created by Satya
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;