
import { useId } from 'react';
import type { InputHTMLAttributes } from 'react';

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  helperText?: string;
  error?: string;
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

const sizeStyles = {
  sm: 'h-8 px-3 text-sm',
  md: 'h-10 px-3 text-sm',
  lg: 'h-12 px-4 text-base',
};

export const Input = ({
  id,
  label,
  helperText,
  error,
  size = 'md',
  fullWidth = false,
  disabled = false,
  required = false,
  readOnly = false,
  className = '',
  type = 'text',
  'aria-describedby': ariaDescribedBy,
  'aria-invalid': ariaInvalid,
  ...props
}: InputProps) => {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const helperId = `${inputId}-helper`;
  const errorId = `${inputId}-error`;

  const describedBy = [
    ariaDescribedBy,
    helperText ? helperId : undefined,
    error ? errorId : undefined,
  ]
    .filter(Boolean)
    .join(' ') || undefined;

  const isInvalid = Boolean(error) ||
    ariaInvalid === true ||
    ariaInvalid === 'true';

  const classes = [
    'w-full rounded-rsd-md border font-sans',
    'bg-white text-rsd-navy',
    'placeholder:text-slate-400',
    'transition-colors duration-200',
    'focus-visible:outline-none',
    'focus-visible:ring-2',
    'focus-visible:ring-offset-2',
    'disabled:cursor-not-allowed disabled:opacity-50',
    'read-only:bg-slate-100',
    isInvalid
      ? 'border-rsd-error focus-visible:ring-rsd-error'
      : 'border-rsd-silver focus-visible:ring-rsd-blue',
    sizeStyles[size],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={[
        'flex flex-col gap-1.5 font-sans',
        fullWidth ? 'w-full' : 'w-fit',
      ].join(' ')}
    >
      {label && (
        <label
          htmlFor={inputId}
          className="text-sm font-medium text-rsd-navy"
        >
          {label}

          {required && (
            <span
              className="ml-1 text-rsd-error"
              aria-hidden="true"
            >
              *
            </span>
          )}
        </label>
      )}

      <input
        {...props}
        id={inputId}
        type={type}
        className={classes}
        disabled={disabled}
        required={required}
        readOnly={readOnly}
        aria-invalid={error ? true : ariaInvalid}
        aria-describedby={describedBy}
      />

      {helperText && (
        <p
          id={helperId}
          className="text-xs text-slate-600"
        >
          {helperText}
        </p>
      )}

      {error && (
        <p
          id={errorId}
          role="alert"
          className="text-xs font-medium text-rsd-error"
        >
          {error}
        </p>
      )}
    </div>
  );
};
