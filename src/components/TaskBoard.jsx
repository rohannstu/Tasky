import { useState, useEffect, useMemo } from 'react';
import TaskCard from './TaskCard';
import TaskForm from './TaskForm';
import TaskFilter from './TaskFilter';
import Modal from './Modal';
import Button from './Button';
import * as api from '../services/api';
import './TaskBoard.css';

/**
 * TaskBoard Component
 * Main task management dashboard
 * 
 * Features:
 * - View all tasks in a card layout
 * - Create new tasks
 * - Edit existing tasks
 * - Delete tasks
 * - Change task status
 * - Filter by status and priority
 * - Search tasks by title
 */
function TaskBoard() {
  // Tasks state
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  // Filter state
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Load tasks on mount
  useEffect(() => {
    loadTasks();
  }, []);

  // Fetch tasks from API
  const loadTasks = async () => {
    setIsLoading(true);
    setError('');
    try {
      const data = await api.fetchTasks();
      setTasks(data);
    } catch (err) {
      setError('Failed to load tasks. Please try again.');
      console.error('Error loading tasks:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Create new task
  const handleCreateTask = async (taskData) => {
    try {
      const newTask = await api.createTask(taskData);
      setTasks((prev) => [...prev, newTask]);
      setShowModal(false);
    } catch (err) {
      setError('Failed to create task. Please try again.');
      console.error('Error creating task:', err);
    }
  };

  // Update existing task
  const handleUpdateTask = async (taskData) => {
    if (!editingTask) return;
    
    try {
      const updated = await api.updateTask(editingTask.id, taskData);
      setTasks((prev) => 
        prev.map((t) => (t.id === editingTask.id ? updated : t))
      );
      setShowModal(false);
      setEditingTask(null);
    } catch (err) {
      setError('Failed to update task. Please try again.');
      console.error('Error updating task:', err);
    }
  };

  // Delete task
  const handleDeleteTask = async (taskId) => {
    // Confirm before deleting
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }
    
    try {
      await api.deleteTask(taskId);
      setTasks((prev) => prev.filter((t) => t.id !== taskId));
    } catch (err) {
      setError('Failed to delete task. Please try again.');
      console.error('Error deleting task:', err);
    }
  };

  // Change task status
  const handleStatusChange = async (taskId, newStatus) => {
    try {
      const updated = await api.updateTaskStatus(taskId, newStatus);
      setTasks((prev) => 
        prev.map((t) => (t.id === taskId ? updated : t))
      );
    } catch (err) {
      setError('Failed to update status. Please try again.');
      console.error('Error updating status:', err);
    }
  };

  // Open modal for creating new task
  const handleOpenCreateModal = () => {
    setEditingTask(null);
    setShowModal(true);
  };

  // Open modal for editing task
  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowModal(true);
  };

  // Close modal
  const handleCloseModal = () => {
    setShowModal(false);
    setEditingTask(null);
  };

  // Clear all filters
  const handleClearFilters = () => {
    setStatusFilter('all');
    setPriorityFilter('all');
    setSearchQuery('');
  };

  // Filter and search tasks
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      // Status filter
      if (statusFilter !== 'all' && task.status !== statusFilter) {
        return false;
      }
      
      // Priority filter
      if (priorityFilter !== 'all' && task.priority !== priorityFilter) {
        return false;
      }
      
      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        return (
          task.title.toLowerCase().includes(query) ||
          task.description?.toLowerCase().includes(query)
        );
      }
      
      return true;
    });
  }, [tasks, statusFilter, priorityFilter, searchQuery]);

  // Calculate task statistics
  const stats = useMemo(() => ({
    total: tasks.length,
    pending: tasks.filter((t) => t.status === 'pending').length,
    inProgress: tasks.filter((t) => t.status === 'in-progress').length,
    completed: tasks.filter((t) => t.status === 'completed').length
  }), [tasks]);

  // Render loading state
  if (isLoading) {
    return (
      <div className="taskboard-loading">
        <div className="loading-spinner"></div>
        <p>Loading tasks...</p>
      </div>
    );
  }

  return (
    <div className="taskboard">
      {/* Header */}
      <header className="taskboard-header">
        <div className="header-title">
          <h1>📋 TaskBoard</h1>
          <p className="header-subtitle">Manage your tasks efficiently</p>
        </div>
        
        {/* Stats */}
        <div className="header-stats">
          <div className="stat-item">
            <span className="stat-value">{stats.total}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat-item stat-pending">
            <span className="stat-value">{stats.pending}</span>
            <span className="stat-label">Pending</span>
          </div>
          <div className="stat-item stat-progress">
            <span className="stat-value">{stats.inProgress}</span>
            <span className="stat-label">In Progress</span>
          </div>
          <div className="stat-item stat-completed">
            <span className="stat-value">{stats.completed}</span>
            <span className="stat-label">Completed</span>
          </div>
        </div>

        {/* Add Task Button */}
        <Button variant="primary" onClick={handleOpenCreateModal}>
          + Add Task
        </Button>
      </header>

      {/* Error message */}
      {error && (
        <div className="taskboard-error">
          <p>{error}</p>
          <button onClick={() => setError('')}>&times;</button>
        </div>
      )}

      {/* Filters */}
      <TaskFilter
        statusFilter={statusFilter}
        priorityFilter={priorityFilter}
        searchQuery={searchQuery}
        onStatusChange={setStatusFilter}
        onPriorityChange={setPriorityFilter}
        onSearchChange={setSearchQuery}
        onClearFilters={handleClearFilters}
      />

      {/* Task Grid */}
      <div className="task-grid">
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={handleEditTask}
              onDelete={handleDeleteTask}
              onStatusChange={handleStatusChange}
            />
          ))
        ) : (
          <div className="taskboard-empty">
            <div className="empty-icon">📝</div>
            <h3>No tasks found</h3>
            <p>
              {tasks.length === 0
                ? "You don't have any tasks yet. Create your first task!"
                : "No tasks match your current filters. Try adjusting your search."}
            </p>
            {tasks.length === 0 && (
              <Button variant="primary" onClick={handleOpenCreateModal}>
                + Create First Task
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Modal for Create/Edit */}
      <Modal
        isOpen={showModal}
        onClose={handleCloseModal}
        title={editingTask ? 'Edit Task' : 'Create New Task'}
        size="medium"
      >
        <TaskForm
          task={editingTask}
          onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
          onCancel={handleCloseModal}
        />
      </Modal>
    </div>
  );
}

export default TaskBoard;
