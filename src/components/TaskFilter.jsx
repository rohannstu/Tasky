import Select from './Select';
import './TaskFilter.css';

/**
 * TaskFilter Component
 * Filter and search controls for tasks
 * 
 * Props:
 * - statusFilter: string - current status filter
 * - priorityFilter: string - current priority filter
 * - searchQuery: string - current search query
 * - onStatusChange: function
 * - onPriorityChange: function
 * - onSearchChange: function
 * - onClearFilters: function
 */
function TaskFilter({
  statusFilter,
  priorityFilter,
  searchQuery,
  onStatusChange,
  onPriorityChange,
  onSearchChange,
  onClearFilters
}) {
  // Status filter options
  const statusOptions = [
    { value: 'all', label: 'All Statuses' },
    { value: 'pending', label: 'Pending' },
    { value: 'in-progress', label: 'In Progress' },
    { value: 'completed', label: 'Completed' }
  ];

  // Priority filter options
  const priorityOptions = [
    { value: 'all', label: 'All Priorities' },
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' }
  ];

  // Check if any filters are active
  const hasActiveFilters = 
    statusFilter !== 'all' || 
    priorityFilter !== 'all' || 
    searchQuery.trim() !== '';

  return (
    <div className="task-filter">
      {/* Search input */}
      <div className="filter-search">
        <input
          type="text"
          className="filter-search-input"
          placeholder="🔍 Search tasks..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        {searchQuery && (
          <button 
            className="filter-search-clear"
            onClick={() => onSearchChange('')}
            aria-label="Clear search"
          >
            &times;
          </button>
        )}
      </div>

      {/* Filter dropdowns */}
      <div className="filter-dropdowns">
        <Select
          name="statusFilter"
          value={statusFilter}
          onChange={(e) => onStatusChange(e.target.value)}
          options={statusOptions}
        />

        <Select
          name="priorityFilter"
          value={priorityFilter}
          onChange={(e) => onPriorityChange(e.target.value)}
          options={priorityOptions}
        />
      </div>

      {/* Clear filters button */}
      {hasActiveFilters && (
        <button 
          className="filter-clear-btn"
          onClick={onClearFilters}
        >
          Clear Filters
        </button>
      )}
    </div>
  );
}

export default TaskFilter;
