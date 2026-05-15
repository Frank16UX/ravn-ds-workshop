import { forwardRef } from 'react';
import classes from './SwitchGroup.module.css';

export interface SwitchGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: 'horizontal' | 'vertical';
  label?: React.ReactNode;
}

export const SwitchGroup = forwardRef<HTMLDivElement, SwitchGroupProps>(
  function SwitchGroup(
    { orientation = 'vertical', label, className, children, ...rest },
    ref,
  ) {
    return (
      <div
        ref={ref}
        role="group"
        data-orientation={orientation}
        className={[classes.root, className].filter(Boolean).join(' ')}
        {...rest}
      >
        {label ? <div className={classes.label}>{label}</div> : null}
        <div className={classes.items}>{children}</div>
      </div>
    );
  },
);

SwitchGroup.displayName = 'SwitchGroup';
