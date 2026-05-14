import { forwardRef } from 'react';
import classes from './Link.module.css';

export type LinkSize = 'sm' | 'base';
export type LinkUnderline = 'always' | 'hover' | 'none';

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  size?: LinkSize;
  underline?: LinkUnderline;
  isExternal?: boolean;
}

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  {
    size = 'base',
    underline = 'always',
    isExternal,
    className,
    children,
    target,
    rel,
    ...rest
  },
  ref,
) {
  const externalProps = isExternal
    ? { target: target ?? '_blank', rel: rel ?? 'noopener noreferrer' }
    : { target, rel };

  return (
    <a
      ref={ref}
      data-size={size}
      data-underline={underline}
      className={[classes.root, className].filter(Boolean).join(' ')}
      {...externalProps}
      {...rest}
    >
      {children}
    </a>
  );
});

Link.displayName = 'Link';
