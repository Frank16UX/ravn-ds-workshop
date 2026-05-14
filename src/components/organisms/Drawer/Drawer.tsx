import { forwardRef } from 'react';
import {
  Modal as AriaModal,
  ModalOverlay,
  Dialog,
  type ModalOverlayProps,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './Drawer.module.css';

export type DrawerPlacement = 'left' | 'right' | 'top' | 'bottom';

export interface DrawerProps extends ModalOverlayProps {
  placement?: DrawerPlacement;
  size?: 'sm' | 'md' | 'lg';
}

export const Drawer = forwardRef<HTMLDivElement, DrawerProps>(function Drawer(
  { className, children, placement = 'right', size = 'md', ...rest },
  ref,
) {
  return (
    <ModalOverlay
      data-placement={placement}
      className={composeRenderPropsClassName(undefined, classes.overlay)}
      {...rest}
    >
      <AriaModal
        ref={ref}
        data-placement={placement}
        data-size={size}
        className={composeRenderPropsClassName(className, classes.drawer)}
      >
        <Dialog className={classes.dialog}>{children as React.ReactNode}</Dialog>
      </AriaModal>
    </ModalOverlay>
  );
});

Drawer.displayName = 'Drawer';
