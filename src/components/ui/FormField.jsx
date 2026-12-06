export default function FormField({
  id,
  label,
  required = false,
  error,
  hint,
  as = 'input',
  className = '',
  children,
  ...props
}) {
  const errorId = error ? `${id}-error` : undefined;
  const hintId = hint ? `${id}-hint` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined;

  const Control = as;

  return (
    <div className={className}>
      {label && (
        <label htmlFor={id} className="form-label">
          {label}
          {required && (
            <span className="ml-1 text-red-600" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}

      <Control
        id={id}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy}
        className="form-input"
        {...props}
      >
        {children}
      </Control>

      {hint && !error && (
        <p id={hintId} className="mt-1.5 text-xs text-brand-muted">
          {hint}
        </p>
      )}

      {error && (
        <p id={errorId} role="alert" className="form-error">
          {error}
        </p>
      )}
    </div>
  );
}
