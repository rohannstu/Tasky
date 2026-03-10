import './TaskCard.css';
import Button from './Button';

/**
 * TaskCard Component
 * Displays a single task with its details
 * 
 * Props:
 * - task: object - task data
 * - onEdit: function - edit handler
 * - onDelete: function - delete handler
 * - onStatusChange: function - status change handler
 */
function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  // Status options for the dropdown
  const statusOptions = [
    { value: 'pending', label: 'Pending' },
    { value: 'in-progress', label: 'In Progress' },
    { value: 'completed', label: 'Completed' }
  ];

  // Get priority badge class
  const getPriorityClass = (priority) => {
    return `priority-badge priority-${priority}`;
  };

  // Get priority label
  const getPriorityLabel = (priority) => {
    const labels = {
      low: 'Low',
      medium: 'Medium',
      high: 'High'
    };
    return labels[priority] || priority;
  };

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return 'No due date';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  // Check if task is overdue
  const isOverdue = () => {
    if (!task.dueDate || task.status === 'completed') return false;
    return new Date(task.dueDate) < new Date();
  };

  return (
    <div className={`task-card ${task.status === 'completed' ? 'task-completed' : ''}`}>
      {/* Header with title and priority */}
      <div className="task-card-header">
        <h3 className="task-title">{task.title}</h3>
        <span className={getPriorityClass(task.priority)}>
          {getPriorityLabel(task.priority)}
        </span>
      </div>

      {/* Description */}
      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      {/* Footer with metadata and actions */}
      <div className="task-card-footer">
        <div className="task-meta">
          {/* Due date */}
          <span className={`task-due-date ${isOverdue() ? 'overdue' : ''}`}>
            📅 {formatDate(task.dueDate)}
          </span>

          {/* Status dropdown */}
          <select
            className="task-status-select"
            value={task.status}
            onChange={(e) => onStatusChange(task.id, e.target.value)}
          >
            {statusOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Action buttons */}
        <div className="task-actions">
          <Button 
            variant="ghost" 
            size="small" 
            onClick={() => onEdit(task)}
          >
            ✏️ Edit
          </Button>
          <Button 
            variant="danger" 
            size="small" 
            onClick={() => onDelete(task.id)}
          >
            🗑️ Delete
          </Button>
        </div>
      </div>
    </div>
  );
}

export default TaskCard;
