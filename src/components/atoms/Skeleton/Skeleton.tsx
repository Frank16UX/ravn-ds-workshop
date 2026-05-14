import { forwardRef } from 'react';
import classes from './Skeleton.module.css';

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  /** When true, renders children with no animation. */
  isLoaded?: boolean;
  children?: React.ReactNode;
}

export const Skeleton = forwardRef<HTMLDivElement, SkeletonProps>(function Skeleton(
  { isLoaded = false, className, children, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      data-loaded={isLoaded || undefined}
      aria-busy={!isLoaded || undefined}
      className={[classes.root, className].filter(Boolean).join(' ')}
      {...rest}
    >
      {children}
    </div>
  );
});

Skeleton.displayName = 'Skeleton';
