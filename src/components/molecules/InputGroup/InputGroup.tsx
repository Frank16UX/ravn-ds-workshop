import { forwardRef } from 'react';
import classes from './InputGroup.module.css';

export interface InputGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  startContent?: React.ReactNode;
  endContent?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
}

export const InputGroup = forwardRef<HTMLDivElement, InputGroupProps>(
  function InputGroup(
    { startContent, endContent, size = 'md', className, children, ...rest },
    ref,
  ) {
    return (
      <div
        ref={ref}
        data-size={size}
        className={[classes.root, className].filter(Boolean).join(' ')}
        {...rest}
      >
        {startContent ? (
          <span className={classes.adornment}>{startContent}</span>
        ) : null}
        <span className={classes.field}>{children}</span>
        {endContent ? (
          <span className={classes.adornment}>{endContent}</span>
        ) : null}
      </div>
    );
  },
);

InputGroup.displayName = 'InputGroup';
