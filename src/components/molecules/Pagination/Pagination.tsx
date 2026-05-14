import { forwardRef, useMemo } from 'react';
import classes from './Pagination.module.css';

export interface PaginationProps extends Omit<React.HTMLAttributes<HTMLElement>, 'onChange'> {
  page: number;
  total: number;
  siblings?: number;
  onChange?: (page: number) => void;
  label?: string;
}

function getPages(page: number, total: number, siblings: number): Array<number | 'ellipsis'> {
  const pages = new Set<number>();
  pages.add(1);
  pages.add(total);
  for (let i = page - siblings; i <= page + siblings; i++) {
    if (i > 1 && i < total) pages.add(i);
  }
  const sorted = [...pages].sort((a, b) => a - b);
  const out: Array<number | 'ellipsis'> = [];
  for (let i = 0; i < sorted.length; i++) {
    const value = sorted[i];
    if (value === undefined) continue;
    if (i > 0) {
      const prev = sorted[i - 1];
      if (prev !== undefined && value - prev > 1) out.push('ellipsis');
    }
    out.push(value);
  }
  return out;
}

export const Pagination = forwardRef<HTMLElement, PaginationProps>(function Pagination(
  { page, total, siblings = 1, onChange, label = 'Pagination', className, ...rest },
  ref,
) {
  const pages = useMemo(
    () => getPages(page, Math.max(1, total), siblings),
    [page, total, siblings],
  );

  return (
    <nav
      ref={ref}
      aria-label={label}
      className={[classes.root, className].filter(Boolean).join(' ')}
      {...rest}
    >
      <button
        type="button"
        className={classes.button}
        aria-label="Previous page"
        disabled={page <= 1}
        onClick={() => onChange?.(Math.max(1, page - 1))}
      >
        ‹
      </button>
      {pages.map((p, i) =>
        p === 'ellipsis' ? (
          <span key={`e${i}`} className={classes.ellipsis} aria-hidden="true">
            …
          </span>
        ) : (
          <button
            key={p}
            type="button"
            className={classes.button}
            data-active={p === page || undefined}
            aria-current={p === page ? 'page' : undefined}
            onClick={() => onChange?.(p)}
          >
            {p}
          </button>
        ),
      )}
      <button
        type="button"
        className={classes.button}
        aria-label="Next page"
        disabled={page >= total}
        onClick={() => onChange?.(Math.min(total, page + 1))}
      >
        ›
      </button>
    </nav>
  );
});

Pagination.displayName = 'Pagination';
