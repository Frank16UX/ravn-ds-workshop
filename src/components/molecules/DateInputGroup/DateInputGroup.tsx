import { forwardRef } from 'react';
import classes from './DateInputGroup.module.css';

export interface DateInputGroupProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
  label?: React.ReactNode;
  description?: React.ReactNode;
  errorMessage?: React.ReactNode;
  children: React.ReactNode;
}

export const DateInputGroup = forwardRef<HTMLDivElement, DateInputGroupProps>(
  function DateInputGroup(
    { label, description, errorMessage, className, children, ...rest },
    ref,
  ) {
    return (
      <div
        ref={ref}
        className={[classes.root, className].filter(Boolean).join(' ')}
        {...rest}
      >
        {label ? <div className={classes.label}>{label}</div> : null}
        <div className={classes.fields}>{children}</div>
        {description ? (
          <div className={classes.description}>{description}</div>
        ) : null}
        {errorMessage ? (
          <div className={classes.error} role="alert">
            {errorMessage}
          </div>
        ) : null}
      </div>
    );
  },
);

DateInputGroup.displayName = 'DateInputGroup';
