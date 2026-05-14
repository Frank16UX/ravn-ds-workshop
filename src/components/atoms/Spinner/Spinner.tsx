import { forwardRef } from 'react';
import classes from './Spinner.module.css';

export type SpinnerSize = 'sm' | 'md' | 'lg' | 'xl';
export type SpinnerColor =
  | 'current'
  | 'accent'
  | 'default'
  | 'success'
  | 'warning'
  | 'danger';

export interface SpinnerProps
  extends Omit<React.SVGAttributes<SVGSVGElement>, 'color'> {
  size?: SpinnerSize;
  color?: SpinnerColor;
  label?: string;
}

export const Spinner = forwardRef<SVGSVGElement, SpinnerProps>(function Spinner(
  { size = 'md', color = 'current', label = 'Loading', className, ...rest },
  ref,
) {
  return (
    <svg
      ref={ref}
      role="progressbar"
      aria-label={label}
      data-size={size}
      data-color={color}
      viewBox="0 0 24 24"
      fill="none"
      className={[classes.root, className].filter(Boolean).join(' ')}
      {...rest}
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeOpacity="0.25"
        strokeWidth="3"
      />
      <path
        d="M22 12a10 10 0 0 1-10 10"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
});

Spinner.displayName = 'Spinner';
