import { forwardRef } from 'react';
import classes from './Surface.module.css';

export type SurfaceLevel = 'default' | 'secondary' | 'tertiary';
export type SurfacePadding = 'none' | 'sm' | 'md' | 'lg';

export interface SurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  level?: SurfaceLevel;
  padding?: SurfacePadding;
  bordered?: boolean;
  radius?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
}

export const Surface = forwardRef<HTMLDivElement, SurfaceProps>(function Surface(
  {
    level = 'default',
    padding = 'md',
    bordered,
    radius = 'lg',
    className,
    ...rest
  },
  ref,
) {
  return (
    <div
      ref={ref}
      data-level={level}
      data-padding={padding}
      data-radius={radius}
      data-bordered={bordered || undefined}
      className={[classes.root, className].filter(Boolean).join(' ')}
      {...rest}
    />
  );
});

Surface.displayName = 'Surface';
