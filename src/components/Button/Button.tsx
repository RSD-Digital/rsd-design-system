
import type { ComponentPropsWithoutRef } from 'react';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'danger';

export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps
  extends ComponentPropsWithoutRef<'button'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  fullWidth?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-rsd-blue text-white hover:bg-blue-700 shadow-rsd-sm',

  secondary:
    'bg-rsd-navy text-rsd-white hover:bg-slate-800 shadow-rsd-sm',

  outline:
    'border border-rsd-blue text-rsd-blue hover:bg-blue-50',

  ghost:
    'text-rsd-blue hover:bg-blue-50',

  danger:
    'bg-rsd-error text-white hover:bg-red-700 shadow-rsd-sm',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'min-h-8 px-3 py-1.5 text-sm',
  md: 'min-h-10 px-4 py-2 text-sm',
  lg: 'min-h-12 px-6 py-3 text-base',
};

export const Button = ({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  fullWidth = false,
  disabled = false,
  className = '',
  children,
  type = 'button',
  ...props
}: ButtonProps) => {
  const classes = [
    'inline-flex items-center justify-center gap-2',
    'rounded-rsd-md font-sans font-semibold',
    'transition-colors duration-200',
    'focus-visible:outline-none',
    'focus-visible:ring-2',
    'focus-visible:ring-rsd-blue',
    'focus-visible:ring-offset-2',
    'disabled:cursor-not-allowed disabled:opacity-50',
    variantStyles[variant],
    sizeStyles[size],
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      {...props}
      type={type}
      className={classes}
      disabled={disabled || isLoading}
      aria-busy={isLoading}
    >
      {isLoading && (
        <span
          aria-hidden="true"
          className="h-4 w-4 animate-spin rounded-full border-2 border-current border-r-transparent motion-reduce:animate-none"
        />
      )}

      {children}
    </button>
  );
};

Button.displayName = 'Button';
