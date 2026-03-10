import './Button.css';

/**
 * Reusable Button Component
 * 
 * Props:
 * - children: text or elements to display inside button
 * - variant: 'primary' | 'secondary' | 'danger' | 'success' (default: 'primary')
 * - size: 'small' | 'medium' | 'large' (default: 'medium')
 * - disabled: boolean (default: false)
 * - onClick: function - click handler
 * - type: 'button' | 'submit' | 'reset' (default: 'button')
 * - fullWidth: boolean - makes button full width
 * 
 * Example usage:
 * <Button variant="primary" size="medium" onClick={() => handleClick()}>
 *   Click Me
 * </Button>
 */
function Button({ 
  children, 
  variant = 'primary', 
  size = 'medium', 
  disabled = false, 
  onClick, 
  type = 'button',
  fullWidth = false,
  className = ''
}) {
  // Build class names dynamically
  const buttonClasses = [
    'btn',
    `btn-${variant}`,
    `btn-${size}`,
    fullWidth && 'btn-full',
    className
  ].filter(Boolean).join(' ');

  return (
    <button
      type={type}
      className={buttonClasses}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export default Button;
