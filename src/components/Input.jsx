import './Input.css';

/**
 * Reusable Input Component
 * 
 * A simple, reusable input field for forms
 * 
 * Props:
 * - label: string - label text displayed above input
 * - type: string - input type (text, email, password, date, etc.)
 * - name: string - input name attribute
 * - value: string - current value
 * - onChange: function - change handler
 * - placeholder: string - placeholder text
 * - error: string - error message to display
 * - required: boolean - is field required
 * - disabled: boolean - is field disabled
 * 
 * Example usage:
 * <Input 
 *   label="Task Title" 
 *   name="title" 
 *   value={title}
 *   onChange={(e) => setTitle(e.target.value)}
 *   placeholder="Enter task title"
 * />
 */
function Input({
  label,
  type = 'text',
  name,
  value,
  onChange,
  placeholder = '',
  error = '',
  required = false,
  disabled = false,
  className = ''
}) {
  return (
    <div className={`input-group ${error ? 'input-group-error' : ''} ${className}`}>
      {label && (
        <label htmlFor={name} className="input-label">
          {label}
          {required && <span className="input-required">*</span>}
        </label>
      )}
      <input
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        className="input-field"
      />
      {error && <span className="input-error">{error}</span>}
    </div>
  );
}

export default Input;
