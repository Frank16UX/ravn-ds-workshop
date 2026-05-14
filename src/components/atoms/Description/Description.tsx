import { forwardRef } from 'react';
import classes from './Description.module.css';

export interface DescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {}

export const Description = forwardRef<HTMLParagraphElement, DescriptionProps>(
  function Description({ className, children, ...rest }, ref) {
    return (
      <p
        ref={ref}
        className={[classes.root, className].filter(Boolean).join(' ')}
        {...rest}
      >
        {children}
      </p>
    );
  },
);

Description.displayName = 'Description';
