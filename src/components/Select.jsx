import './Select.css';

/**
 * Reusable Select/Dropdown Component
 * 
 * Props:
 * - label: string - label text
 * - name: string - input name
 * - value: string - current value
 * - onChange: function - change handler
 * - options: array of { value, label } objects
 * - required: boolean
 * - disabled: boolean
 * 
 * Example usage:
 * <Select
 *   label="Status"
 *   name="status"
 *   value={status}
 *   onChange={(e) => setStatus(e.target.value)}
 *   options={[
 *     { value: 'pending', label: 'Pending' },
 *     { value: 'in-progress', label: 'In Progress' },
 *     { value: 'completed', label: 'Completed' }
 *   ]}
 * />
 */
function Select({
  label,
  name,
  value,
  onChange,
  options = [],
  required = false,
  disabled = false,
  className = ''
}) {
  return (
    <div className={`select-group ${className}`}>
      {label && (
        <label htmlFor={name} className="select-label">
          {label}
          {required && <span className="select-required">*</span>}
        </label>
      )}
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        disabled={disabled}
        required={required}
        className="select-field"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default Select;
