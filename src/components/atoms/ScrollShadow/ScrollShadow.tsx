import { forwardRef } from 'react';
import classes from './ScrollShadow.module.css';

export interface ScrollShadowProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: 'horizontal' | 'vertical';
}

export const ScrollShadow = forwardRef<HTMLDivElement, ScrollShadowProps>(
  function ScrollShadow(
    { orientation = 'vertical', className, ...rest },
    ref,
  ) {
    return (
      <div
        ref={ref}
        data-orientation={orientation}
        className={[classes.root, className].filter(Boolean).join(' ')}
        {...rest}
      />
    );
  },
);

ScrollShadow.displayName = 'ScrollShadow';
