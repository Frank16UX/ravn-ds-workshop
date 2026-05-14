import { forwardRef } from 'react';
import {
  Toolbar as AriaToolbar,
  type ToolbarProps as AriaToolbarProps,
} from 'react-aria-components';
import classes from './Toolbar.module.css';

export interface ToolbarProps extends AriaToolbarProps {}

export const Toolbar = forwardRef<HTMLDivElement, ToolbarProps>(function Toolbar(
  { className, ...rest },
  ref,
) {
  return (
    <AriaToolbar
      ref={ref}
      className={[classes.root, className].filter(Boolean).join(' ')}
      {...rest}
    />
  );
});

Toolbar.displayName = 'Toolbar';
