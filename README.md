# Event Analytics Viewer

A modern, interactive dashboard for visualizing and analyzing real-time user event tracking data. Built with React, Vite, Tailwind CSS, and Recharts.

![Dashboard Preview](src/assets/hero.png)

## 📋 Project Overview

### What Problem It Solves

This dashboard addresses the need to understand user behavior and engagement within an application. It provides:

- **Real-time Event Tracking**: Monitor user actions as they happen (app opens, task views, creations, completions)
- **User Behavior Analysis**: Understand how users move through your application via funnel analysis
- **Segmentation Insights**: Break down users by role, subscription plan, and device type
- **Session Analytics**: Analyze how long users spend in the app and identify engagement patterns
- **Interactive Filtering**: Slice and dice data by date range, event type, user properties, and device

### Who Is This For

- Product Managers tracking user engagement metrics
- Developers debugging user flows
- Data Analysts reviewing conversion rates
- Stakeholders monitoring application health

---

## 🛠️ Tech Stack Explanation

| Technology | Purpose | Why It Was Chosen |
|------------|---------|-------------------|
| **React 19** | UI Framework | Component-based architecture, large ecosystem, efficient updates |
| **Vite** | Build Tool | Lightning-fast dev server, optimized production builds, out-of-the-box HMR |
| **Tailwind CSS 4** | Styling | Utility-first CSS, rapid development, consistent design system |
| **Recharts** | Data Visualization | React-native charting library, declarative, customizable |
| **Axios** | HTTP Client | Promise-based, easy error handling, interceptors support |
| **JSON Server** | Mock API | Rapid prototyping, RESTful endpoints from a JSON file |

### Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                        Browser                               │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐  │
│  │   React UI   │───▶│   State      │◀───│   Recharts   │  │
│  │  Components  │    │  (useState)  │    │   Charts     │  │
│  └──────────────┘    └──────┬───────┘    └──────────────┘  │
│         ▲                  │                                  │
│         │                  ▼                                  │
│  ┌─────────────────────────────────────┐                    │
│  │           JSON Server              │                    │
│  │        (http://localhost:3001)     │                    │
│  └─────────────────────────────────────┘                    │
└─────────────────────────────────────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────────────────────────────┐
│                  db.json (Mock Data)                        │
│        100,000+ event records for demo purposes            │
└─────────────────────────────────────────────────────────────┘
```

---

## 📁 Folder Structure

```
event-analytics-viewer/
├── public/                    # Static assets
│   ├── favicon.svg           # Website favicon
│   └── icons.svg            # SVG icons
├── src/
│   ├── assets/              # Images and static media
│   │   ├── hero.png        # Dashboard preview image
│   │   ├── react.svg       # React logo
│   │   └── vite.svg        # Vite logo
│   ├── charts/             # Chart components (Recharts)
│   │   ├── EventFrequencyChart.jsx      # Line chart - events over time
│   │   ├── FunnelVisualization.jsx      # Bar chart - user conversion funnel
│   │   ├── LiveEventFeed.jsx            # List - real-time event stream
│   │   ├── SessionDurationDistribution.jsx  # Bar chart - session length analysis
│   │   └── UserSegmentation.jsx         # Pie/Bar charts - user breakdown
│   ├── components/         # Reusable UI components
│   │   └── EventFilters.jsx            # Filter controls for dashboard
│   ├── pages/             # Page-level components
│   │   └── Dashboard.jsx  # Main dashboard container
│   ├── App.jsx           # Root component
│   ├── App.css          # Global styles (empty)
│   ├── index.css        # Tailwind imports and custom utilities
│   └── main.jsx         # React entry point
├── db.json              # Mock event data (100k+ records)
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
├── vite.config.js       # Vite configuration
└── eslint.config.js    # Linter configuration
```

---

## 📄 File Explanations

### Core Application Files

| File | Responsibility |
|------|----------------|
| [`src/main.jsx`](src/main.jsx:1) | React application entry point; creates the root React element and mounts the App component |
| [`src/App.jsx`](src/App.jsx:4) | Root component; wraps the Dashboard with a full-screen container |
| [`src/index.css`](src/index.css:1) | Tailwind CSS imports and custom utility classes (animation) |

### Page Components

| File | Responsibility |
|------|----------------|
| [`src/pages/Dashboard.jsx`](src/pages/Dashboard.jsx:10) | **Main orchestrator**: fetches data from API, manages filter state, computes derived data (filtered events, funnel), and passes data to child components |

### Components

| File | Responsibility |
|------|----------------|
| [`src/components/EventFilters.jsx`](src/components/EventFilters.jsx:3) | UI for filtering events by date range, event type, user role, plan, and device type; emits filter changes to parent |

### Chart Components

| File | Responsibility |
|------|----------------|
| [`src/charts/EventFrequencyChart.jsx`](src/charts/EventFrequencyChart.jsx:4) | Line chart showing event counts over time; supports toggling individual event types |
| [`src/charts/FunnelVisualization.jsx`](src/charts/FunnelVisualization.jsx:4) | Vertical bar chart + progress bars showing user conversion through stages (opened → viewed → created → completed) |
| [`src/charts/UserSegmentation.jsx`](src/charts/UserSegmentation.jsx:29) | Pie charts (role, plan) + bar chart (device) showing user distribution with statistics |
| [`src/charts/SessionDurationDistribution.jsx`](src/charts/SessionDurationDistribution.jsx:34) | Session analysis: groups events into sessions (30-min threshold), calculates duration stats, displays distribution histogram |
| [`src/charts/LiveEventFeed.jsx`](src/charts/LiveEventFeed.jsx:3) | Scrollable event list showing latest 50 events with timestamps and user details |

### Configuration Files

| File | Responsibility |
|------|----------------|
| [`package.json`](package.json:1) | Project metadata, dependencies, and npm scripts |
| [`vite.config.js`](vite.config.js:6) | Vite build configuration with React and Tailwind plugins |
| [`db.json`](db.json:1) | Mock database containing 100,000+ event records |

---

## 🔄 Data Flow

### Step-by-Step Data Journey

```
┌─────────────────┐
│   JSON Server   │  ← Mock REST API at http://localhost:3001/events
│   (db.json)    │
└────────┬────────┘
         │ HTTP GET /events
         ▼
┌─────────────────┐
│   axios.get()   │  ← HTTP client fetches raw event array
│   (Dashboard)  │
└────────┬────────┘
         │ setEvents(response.data)
         ▼
┌─────────────────┐
│   useState      │  ← Events stored in React state
│   events: []    │     Raw event data from API
└────────┬────────┘
         │ filters + events
         ▼
┌─────────────────┐
│   useMemo       │  ← Filters events based on selected criteria
│   filteredEvents│     (date, type, role, plan, device)
└────────┬────────┘
         │ filteredEvents
         ▼
┌─────────────────┐
│  Chart Props    │  ← Each chart receives filtered data
│  events={...}   │     as a prop
└────────┬────────┘
         │
    ┌────┴────┬─────────────┬─────────────┐
    ▼         ▼             ▼             ▼
┌───────┐ ┌────────┐ ┌──────────┐ ┌──────────┐
│ Line  │ │ Funnel │ │ Segment  │ │ Session  │
│ Chart │ │ Chart  │ │ Charts   │ │ Chart    │
└───────┘ └────────┘ └──────────┘ └──────────┘
         │
         ▼
┌─────────────────┐
│  Recharts       │  ← Library renders SVG/Canvas charts
│  Library        │     based on provided data
└─────────────────┘
```

### State Management

- **Local State** (`useState`): Manages raw events, filter values, and chart-specific state (e.g., toggled event types)
- **Derived State** (`useMemo`): Automatically recalculated when dependencies change
  - `filteredEvents`: Events matching selected filters
  - `funnelData`: Computed conversion funnel from filtered events
- **No Redux/Context**: Simple prop passing is sufficient for this single-page application

---

## 🏗️ Component Hierarchy

```
App
└── Dashboard (Page Container)
    ├── EventFilters (UI Controls)
    ├── EventFrequencyChart (Line Chart)
    ├── FunnelVisualization (Bar Chart)
    ├── UserSegmentation (Pie + Bar Charts)
    │   └── CustomTooltip (Reusable)
    ├── SessionDurationDistribution (Bar Chart)
    │   └── CustomTooltip (Reusable)
    └── LiveEventFeed (Event List)
```

### Component Responsibilities

1. **Dashboard**: Orchestrates data fetching, filtering logic, and child component composition
2. **EventFilters**: Pure presentational component; emits filter changes upward
3. **Chart Components**: Receive data, transform it for visualization, render Recharts elements

---

## ✨ Key Features Implemented

### 1. Event Frequency Tracking
- Line chart showing events over time
- Toggle individual event types on/off
- Color-coded for easy differentiation

### 2. User Funnel Analysis
- 4-stage funnel: App Opened → Task Viewed → Task Created → Task Completed
- Progress bar visualization with drop-off metrics
- Conversion rate calculations

### 3. User Segmentation
- Breakdown by User Role (Pie Chart)
- Breakdown by Subscription Plan (Pie Chart)
- Breakdown by Device Type (Bar Chart)
- Key statistics: total users, most common categories

### 4. Session Duration Analysis
- Sessions defined by 30-minute inactivity threshold
- Statistics: average, median, shortest, longest session
- Distribution histogram across duration buckets

### 5. Live Event Feed
- Real-time event stream (latest 50)
- Color-coded event types with icons
- Auto-scroll toggle

### 6. Multi-Filter System
- Date Range (start/end)
- Event Type
- User Role
- Subscription Plan
- Device Type

---

## ⚡ Performance Optimizations

### useMemo Hook Usage

The project leverages React's `useMemo` hook for expensive calculations:

| Location | Memoized Value | Dependencies |
|----------|----------------|---------------|
| [`Dashboard.jsx:31`](src/pages/Dashboard.jsx:31) | `filteredEvents` | `[events, filters]` |
| [`Dashboard.jsx:74`](src/pages/Dashboard.jsx:74) | `funnelData` | `[filteredEvents]` |
| [`EventFrequencyChart.jsx:7`](src/charts/EventFrequencyChart.jsx:7) | Chart data transformation | `[events]` |
| [`UserSegmentation.jsx:30`](src/charts/UserSegmentation.jsx:30) | Segmentation statistics | `[events]` |
| [`SessionDurationDistribution.jsx:35`](src/charts/SessionDurationDistribution.jsx:35) | Session calculations | `[events]` |
| [`LiveEventFeed.jsx:6`](src/charts/LiveEventFeed.jsx:6) | Display events | `[events]` |

### Other Optimizations

- **ResponsiveContainer**: Recharts component that automatically resizes charts to fit parent container
- **Event Type Toggle**: Only renders selected lines in the frequency chart
- **Data Slicing**: Live feed limits to 50 most recent events

---

## 🚀 How to Run the Project

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
# Navigate to project directory
cd event-analytics-viewer

# Install dependencies
npm install
```

### Running the Application

```bash
# Start both JSON server and Vite dev server
npm run start
```

This command runs:
1. **JSON Server** on `http://localhost:3001` - serves the mock event data
2. **Vite Dev Server** on `http://localhost:5173` - serves the React application

Alternatively, you can run them separately:

```bash
# Terminal 1: Start mock API
npm run server

# Terminal 2: Start React app
npm run dev
```

### Building for Production

```bash
# Create optimized production build
npm run build

# Preview production build
npm run preview
```

### Accessing the Dashboard

Open your browser and navigate to:
- **Development**: http://localhost:5173
- **Production (preview)**: http://localhost:4173

---

## 📊 Code Flow Explanation

### Internal Step-by-Step Workflow

#### 1. Application Initialization
```
main.jsx → createRoot() → <App />
```

1. `main.jsx` calls `createRoot()` with the DOM element `#root`
2. React renders the `<App />` component
3. `App` renders the `<Dashboard />` component

#### 2. Data Fetching (Dashboard Mount)
```
Dashboard useEffect → axios.get('http://localhost:3001/events')
                                    ↓
                           setEvents(response.data)
                                    ↓
                           [events] state updated
                                    ↓
                           Components re-render
```

1. On first render, `useEffect` fires (empty dependency array `[]`)
2. `axios.get()` fetches all 100k+ events from JSON Server
3. `setEvents()` updates the state
4. React detects state change → re-renders Dashboard and children

#### 3. Filtering Process
```
[events] + [filters]
        ↓ useMemo
[filteredEvents]
```

1. User selects filter options in `EventFilters` component
2. `onFilterChange` callback updates `filters` state in Dashboard
3. `useMemo` with dependency `[events, filters]` recalculates
4. Filter logic applies: date range → event type → role → plan → device
5. Result: `filteredEvents` array (subset of original events)

#### 4. Derived Data Computation
```
[filteredEvents] → useMemo (funnelData) → Chart components
```

1. `funnelData` useMemo groups events by user ID
2. Sorts each user's events chronologically
3. Determines which funnel stages each user completed
4. Returns array: [{stage, count, dropOff}, ...]

#### 5. Chart Rendering
```
[filteredEvents] → Chart Component → Recharts → SVG/Canvas
```

1. Each chart receives `events` prop
2. Component transforms raw events into chart-friendly format
3. Recharts renders interactive SVG visualizations
4. User can hover for tooltips, toggle elements, resize

#### 6. Event Feed Updates
```
[filteredEvents] → useMemo → slice(0,50) → reverse()
                                        ↓
                               LiveEventFeed displays
```

1. `displayEvents` memo picks last 50 events
2. Reverses order (newest first)
3. Maps each to a styled event card
4. `autoScroll` ref keeps view at bottom

### User Interaction Flow

```
1. User changes filter
       ↓
2. EventFilters.onFilterChange(filters)
       ↓
3. Dashboard.setFilters(newFilters)
       ↓
4. useMemo recalculates filteredEvents
       ↓
5. Charts receive new filteredEvents
       ↓
6. Charts re-render with new data
       ↓
7. UI updates with filtered results
```

---

## 🔮 Future Improvements

### High Priority

1. **Real API Integration**
   - Replace JSON Server with actual backend endpoints
   - Add authentication (JWT)
   - Implement pagination for large datasets

2. **Date Range Optimization**
   - Server-side filtering to reduce payload
   - Add loading states during data fetches

3. **State Management**
   - Consider React Context for filter state
   - Or Zustand/Redux for global state

### Medium Priority

4. **Enhanced Interactivity**
   - Click chart elements to drill down
   - Export charts as PNG/PDF

5. **Additional Charts**
   - Retention curves
   - Heatmaps (time of day vs day of week)

6. **Accessibility**
   - Keyboard navigation
   - Screen reader support

### Lower Priority

7. **Performance**
   - Virtualized lists for 100k+ events
   - Web Workers for data processing

8. **Testing**
   - Unit tests with Vitest
   - Component tests with React Testing Library

9. **Deployment**
   - Docker containerization
   - CI/CD pipeline (GitHub Actions)

---

## 📝 License

This project is for demonstration purposes.

---

## 👤 Author

Created by Satya | Event Analytics Dashboard
