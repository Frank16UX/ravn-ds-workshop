import { forwardRef } from 'react';
import classes from './ButtonGroup.module.css';

export interface ButtonGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: 'horizontal' | 'vertical';
  attached?: boolean;
}

export const ButtonGroup = forwardRef<HTMLDivElement, ButtonGroupProps>(
  function ButtonGroup(
    { orientation = 'horizontal', attached, className, ...rest },
    ref,
  ) {
    return (
      <div
        ref={ref}
        role="group"
        data-orientation={orientation}
        data-attached={attached || undefined}
        className={[classes.root, className].filter(Boolean).join(' ')}
        {...rest}
      />
    );
  },
);

ButtonGroup.displayName = 'ButtonGroup';
