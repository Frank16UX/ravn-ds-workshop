import { forwardRef, useState } from 'react';
import classes from './Avatar.module.css';

export type AvatarSize = 'sm' | 'md' | 'lg' | 'xl';
export type AvatarShape = 'circle' | 'square';

export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  src?: string;
  alt?: string;
  name?: string;
  size?: AvatarSize;
  shape?: AvatarShape;
  fallback?: React.ReactNode;
}

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(function Avatar(
  { src, alt, name, size = 'md', shape = 'circle', fallback, className, ...rest },
  ref,
) {
  const [loadFailed, setLoadFailed] = useState(false);
  const showImage = src && !loadFailed;
  const initials = name ? getInitials(name) : undefined;

  return (
    <span
      ref={ref}
      data-size={size}
      data-shape={shape}
      className={[classes.root, className].filter(Boolean).join(' ')}
      {...rest}
    >
      {showImage ? (
        <img
          className={classes.image}
          src={src}
          alt={alt ?? name ?? ''}
          onError={() => setLoadFailed(true)}
        />
      ) : (
        <span className={classes.fallback} aria-label={alt ?? name}>
          {fallback ?? initials ?? '?'}
        </span>
      )}
    </span>
  );
});

Avatar.displayName = 'Avatar';
