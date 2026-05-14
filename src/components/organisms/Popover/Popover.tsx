import { forwardRef } from 'react';
import {
  Popover as AriaPopover,
  OverlayArrow,
  type PopoverProps as AriaPopoverProps,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './Popover.module.css';

export interface PopoverProps extends AriaPopoverProps {
  showArrow?: boolean;
}

const PopoverRoot = forwardRef<HTMLElement, PopoverProps>(function Popover(
  { className, children, showArrow = false, offset = 8, ...rest },
  ref,
) {
  return (
    <AriaPopover
      ref={ref}
      offset={offset}
      className={composeRenderPropsClassName(className, classes.root)}
      {...rest}
    >
      {showArrow ? (
        <OverlayArrow className={classes.arrow}>
          <svg width={12} height={12} viewBox="0 0 12 12">
            <path d="M0 0 L6 6 L12 0" fill="currentColor" />
          </svg>
        </OverlayArrow>
      ) : null}
      {children as React.ReactNode}
    </AriaPopover>
  );
});
PopoverRoot.displayName = 'Popover';

export const PopoverContent = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  function PopoverContent({ className, ...rest }, ref) {
    return (
      <div
        ref={ref}
        className={[classes.content, className].filter(Boolean).join(' ')}
        {...rest}
      />
    );
  },
);
PopoverContent.displayName = 'Popover.Content';

export const Popover = Object.assign(PopoverRoot, {
  Content: PopoverContent,
});
