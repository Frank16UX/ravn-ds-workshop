import { forwardRef } from 'react';
import classes from './ErrorMessage.module.css';

export interface ErrorMessageProps extends React.HTMLAttributes<HTMLParagraphElement> {}

export const ErrorMessage = forwardRef<HTMLParagraphElement, ErrorMessageProps>(
  function ErrorMessage({ className, children, ...rest }, ref) {
    return (
      <p
        ref={ref}
        role="alert"
        className={[classes.root, className].filter(Boolean).join(' ')}
        {...rest}
      >
        {children}
      </p>
    );
  },
);

ErrorMessage.displayName = 'ErrorMessage';
