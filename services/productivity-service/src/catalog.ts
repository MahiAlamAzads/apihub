import { events, todos } from './data/productivity.data.js';

export const PRODUCTIVITY_CATALOG = [
  { name: 'todos', label: 'Todos', category: 'Productivity & Events', description: 'Task items with completion state, priority levels, and due dates.', endpoint: '/api/v1/productivity/todos', count: todos.length, fields: Object.keys(todos[0]), sampleQuery: '/api/v1/productivity/todos?completed=false&priority=high' },
  { name: 'events', label: 'Events', category: 'Productivity & Events', description: 'Conferences, workshops, meetups, and hackathons with capacity.', endpoint: '/api/v1/productivity/events', count: events.length, fields: Object.keys(events[0]), sampleQuery: '/api/v1/productivity/events?online=true' },
];
