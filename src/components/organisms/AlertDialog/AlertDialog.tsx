import { forwardRef } from 'react';
import {
  Modal as AriaModal,
  ModalOverlay,
  Dialog,
  Heading,
  type ModalOverlayProps,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './AlertDialog.module.css';

export type AlertDialogColor = 'accent' | 'warning' | 'danger';

export interface AlertDialogProps extends Omit<ModalOverlayProps, 'children'> {
  title: React.ReactNode;
  color?: AlertDialogColor;
  actions?: React.ReactNode;
  children?: React.ReactNode;
}

export const AlertDialog = forwardRef<HTMLDivElement, AlertDialogProps>(
  function AlertDialog(
    { title, color = 'accent', actions, className, children, ...rest },
    ref,
  ) {
    return (
      <ModalOverlay
        className={composeRenderPropsClassName(undefined, classes.overlay)}
        {...rest}
      >
        <AriaModal
          ref={ref}
          data-color={color}
          className={composeRenderPropsClassName(className, classes.modal)}
        >
          <Dialog role="alertdialog" className={classes.dialog}>
            <Heading slot="title" className={classes.title}>{title}</Heading>
            {children ? <div className={classes.body}>{children}</div> : null}
            {actions ? <div className={classes.actions}>{actions}</div> : null}
          </Dialog>
        </AriaModal>
      </ModalOverlay>
    );
  },
);

AlertDialog.displayName = 'AlertDialog';
