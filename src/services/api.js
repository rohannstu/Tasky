/**
 * Mock API Service
 * Simulates REST API calls for task management
 * This is beginner-friendly - it mimics how real REST APIs work
 * 
 * In a real app, these would be fetch() or axios calls to a backend server
 */

// Local storage key for tasks
const STORAGE_KEY = 'taskboard_tasks';

// Initial sample tasks - helps beginners see data right away
const initialTasks = [
  {
    id: 1,
    title: 'Learn React basics',
    description: 'Understand components, props, and state',
    status: 'completed',
    priority: 'high',
    dueDate: '2026-03-15',
    createdAt: '2026-03-01T10:00:00Z'
  },
  {
    id: 2,
    title: 'Build TaskBoard project',
    description: 'Create a task management dashboard',
    status: 'in-progress',
    priority: 'high',
    dueDate: '2026-03-20',
    createdAt: '2026-03-05T09:00:00Z'
  },
  {
    id: 3,
    title: 'Study CSS fundamentals',
    description: 'Learn flexbox and grid layouts',
    status: 'pending',
    priority: 'medium',
    dueDate: '2026-03-25',
    createdAt: '2026-03-08T14:00:00Z'
  },
  {
    id: 4,
    title: 'Read project documentation',
    description: 'Review README and code comments',
    status: 'pending',
    priority: 'low',
    dueDate: '2026-04-01',
    createdAt: '2026-03-09T11:00:00Z'
  }
];

/**
 * Helper function to simulate network delay
 * This makes the API feel real - like waiting for a server response
 */
const delay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * GET - Fetch all tasks
 * In real REST API: GET /api/tasks
 */
export const fetchTasks = async () => {
  await delay(300); // Simulate network delay
  
  // Try to get from localStorage first
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  
  // If no stored data, use initial tasks and save them
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialTasks));
  return initialTasks;
};

/**
 * POST - Create a new task
 * In real REST API: POST /api/tasks
 */
export const createTask = async (taskData) => {
  await delay(300);
  
  const tasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  
  const newTask = {
    ...taskData,
    id: Date.now(), // Generate unique ID (real apps use database IDs)
    createdAt: new Date().toISOString()
  };
  
  tasks.push(newTask);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  
  return newTask;
};

/**
 * PUT - Update an existing task
 * In real REST API: PUT /api/tasks/:id
 */
export const updateTask = async (id, updates) => {
  await delay(300);
  
  const tasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  const index = tasks.findIndex(t => t.id === id);
  
  if (index === -1) {
    throw new Error('Task not found');
  }
  
  tasks[index] = { ...tasks[index], ...updates };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  
  return tasks[index];
};

/**
 * DELETE - Remove a task
 * In real REST API: DELETE /api/tasks/:id
 */
export const deleteTask = async (id) => {
  await delay(300);
  
  const tasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  const filtered = tasks.filter(t => t.id !== id);
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  
  return { success: true };
};

/**
 * PATCH - Update task status (partial update)
 * In real REST API: PATCH /api/tasks/:id/status
 */
export const updateTaskStatus = async (id, status) => {
  return updateTask(id, { status });
};

export default {
  fetchTasks,
  createTask,
  updateTask,
  deleteTask,
  updateTaskStatus
};
