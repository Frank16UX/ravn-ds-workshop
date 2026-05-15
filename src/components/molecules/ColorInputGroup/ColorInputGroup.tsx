import { forwardRef } from 'react';
import classes from './ColorInputGroup.module.css';

export interface ColorInputGroupProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
  label?: React.ReactNode;
  description?: React.ReactNode;
  children: React.ReactNode;
}

export const ColorInputGroup = forwardRef<HTMLDivElement, ColorInputGroupProps>(
  function ColorInputGroup({ label, description, className, children, ...rest }, ref) {
    return (
      <div
        ref={ref}
        className={[classes.root, className].filter(Boolean).join(' ')}
        {...rest}
      >
        {label ? <div className={classes.label}>{label}</div> : null}
        <div className={classes.fields}>{children}</div>
        {description ? <div className={classes.description}>{description}</div> : null}
      </div>
    );
  },
);

ColorInputGroup.displayName = 'ColorInputGroup';
