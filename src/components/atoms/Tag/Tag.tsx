import { forwardRef } from 'react';
import classes from './Tag.module.css';

export type TagColor =
  | 'default'
  | 'accent'
  | 'success'
  | 'warning'
  | 'danger';
export type TagSize = 'sm' | 'md';

export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  color?: TagColor;
  size?: TagSize;
  children: React.ReactNode;
}

export const Tag = forwardRef<HTMLSpanElement, TagProps>(function Tag(
  { color = 'default', size = 'md', className, children, ...rest },
  ref,
) {
  return (
    <span
      ref={ref}
      data-color={color}
      data-size={size}
      className={[classes.root, className].filter(Boolean).join(' ')}
      {...rest}
    >
      {children}
    </span>
  );
});

Tag.displayName = 'Tag';
