import React from 'react';

const EventFilters = ({ filters, onFilterChange, events }) => {
  const eventTypes = [...new Set(events.map(event => event.event))];
  const userRoles = [...new Set(events.map(event => event.user.properties.role))];
  const userPlans = [...new Set(events.map(event => event.user.properties.plan))];
  const deviceTypes = [...new Set(events.map(event => event.user.properties.device.type))];

  const handleChange = (e) => {
    const { name, value } = e.target;
    onFilterChange({
      ...filters,
      [name]: value
    });
  };

  const handleDateChange = (e) => {
    const { name, value } = e.target;
    onFilterChange({
      ...filters,
      dateRange: {
        ...filters.dateRange,
        [name]: value
      }
    });
  };

  const clearFilters = () => {
    onFilterChange({
      dateRange: { start: '', end: '' },
      eventType: '',
      userRole: '',
      userPlan: '',
      deviceType: ''
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4">Filters</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Start Date
          </label>
          <input
            type="date"
            name="start"
            value={filters.dateRange.start}
            onChange={handleDateChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            End Date
          </label>
          <input
            type="date"
            name="end"
            value={filters.dateRange.end}
            onChange={handleDateChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Event Type
          </label>
          <select
            name="eventType"
            value={filters.eventType}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Events</option>
            {eventTypes.map(type => (
              <option key={type} value={type}>{type.replace('_', ' ').toUpperCase()}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            User Role
          </label>
          <select
            name="userRole"
            value={filters.userRole}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Roles</option>
            {userRoles.map(role => (
              <option key={role} value={role}>{role.toUpperCase()}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            User Plan
          </label>
          <select
            name="userPlan"
            value={filters.userPlan}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Plans</option>
            {userPlans.map(plan => (
              <option key={plan} value={plan}>{plan.toUpperCase()}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Device Type
          </label>
          <select
            name="deviceType"
            value={filters.deviceType}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Devices</option>
            {deviceTypes.map(device => (
              <option key={device} value={device}>{device.toUpperCase()}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="mt-4">
        <button
          onClick={clearFilters}
          className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition-colors"
        >
          Clear All Filters
        </button>
      </div>
    </div>
  );
};

export default EventFilters;