/**
 * Dropdown = Menu paired with a Button trigger and a chevron.
 * Thin convenience wrapper over Menu.
 */
import { forwardRef } from 'react';
import {
  MenuTrigger,
  Button as AriaButton,
  type ButtonProps as AriaButtonProps,
} from 'react-aria-components';
import { Menu } from '../Menu';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './Dropdown.module.css';

export interface DropdownProps extends React.HTMLAttributes<HTMLDivElement> {
  trigger: React.ReactNode;
  children: React.ReactNode;
}

const DropdownRoot = forwardRef<HTMLDivElement, DropdownProps>(function Dropdown(
  { trigger, className, children, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      className={[classes.root, className].filter(Boolean).join(' ')}
      {...rest}
    >
      <MenuTrigger>
        {trigger}
        <Menu.Popover>{children}</Menu.Popover>
      </MenuTrigger>
    </div>
  );
});
DropdownRoot.displayName = 'Dropdown';

export const DropdownTrigger = forwardRef<HTMLButtonElement, AriaButtonProps>(
  function DropdownTrigger({ className, children, ...rest }, ref) {
    return (
      <AriaButton
        ref={ref}
        className={composeRenderPropsClassName(className, classes.trigger)}
        {...rest}
      >
        {(rp) => (
          <>
            {typeof children === 'function' ? children(rp) : children}
            <svg viewBox="0 0 16 16" width={14} height={14} className={classes.chevron}>
              <path
                d="M4 6l4 4 4-4"
                stroke="currentColor"
                strokeWidth="1.5"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </>
        )}
      </AriaButton>
    );
  },
);
DropdownTrigger.displayName = 'Dropdown.Trigger';

export const Dropdown = Object.assign(DropdownRoot, {
  Trigger: DropdownTrigger,
  Menu,
  Item: Menu.Item,
  Separator: Menu.Separator,
});
