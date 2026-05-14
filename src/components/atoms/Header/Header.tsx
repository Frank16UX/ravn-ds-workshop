import { forwardRef } from 'react';
import classes from './Header.module.css';

export type HeaderLevel = 1 | 2 | 3 | 4;

export interface HeaderProps extends React.HTMLAttributes<HTMLHeadingElement> {
  level?: HeaderLevel;
}

const LEVEL_CLASS: Record<HeaderLevel, string | undefined> = {
  1: classes.level1,
  2: classes.level2,
  3: classes.level3,
  4: classes.level4,
};

export const Header = forwardRef<HTMLHeadingElement, HeaderProps>(function Header(
  { level = 2, className, children, ...rest },
  ref,
) {
  const Tag = `h${level}` as 'h1';
  return (
    <Tag
      ref={ref}
      className={[classes.root, LEVEL_CLASS[level], className]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {children}
    </Tag>
  );
});

Header.displayName = 'Header';
