import { forwardRef } from 'react';
import {
  Breadcrumbs as AriaBreadcrumbs,
  Breadcrumb as AriaBreadcrumb,
  type BreadcrumbsProps as AriaBreadcrumbsProps,
  type BreadcrumbProps as AriaBreadcrumbProps,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './Breadcrumbs.module.css';

export interface BreadcrumbsProps<T> extends AriaBreadcrumbsProps<T> {}

function BreadcrumbsRootInner<T extends object>(
  { className, ...rest }: BreadcrumbsProps<T>,
  ref: React.ForwardedRef<HTMLOListElement>,
) {
  return (
    <AriaBreadcrumbs
      ref={ref}
      className={[classes.root, className].filter(Boolean).join(' ')}
      {...rest}
    />
  );
}

const BreadcrumbsRoot = forwardRef(BreadcrumbsRootInner) as <T extends object>(
  props: BreadcrumbsProps<T> & { ref?: React.ForwardedRef<HTMLOListElement> },
) => React.ReactElement;

export interface BreadcrumbItemProps extends AriaBreadcrumbProps {}

export const BreadcrumbItem = forwardRef<HTMLLIElement, BreadcrumbItemProps>(
  function BreadcrumbItem({ className, ...rest }, ref) {
    return (
      <AriaBreadcrumb
        ref={ref}
        className={composeRenderPropsClassName(className, classes.item)}
        {...rest}
      />
    );
  },
);
BreadcrumbItem.displayName = 'Breadcrumbs.Item';

export const Breadcrumbs = Object.assign(BreadcrumbsRoot, {
  Item: BreadcrumbItem,
});
