import { forwardRef } from 'react';
import {
  Modal as AriaModal,
  ModalOverlay,
  Dialog,
  type ModalOverlayProps,
  type DialogProps,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './Modal.module.css';

export interface ModalProps extends ModalOverlayProps {
  /** Whether to render an accessible <Dialog> wrapper inside. Default true. */
  withDialog?: boolean;
  dialogProps?: DialogProps;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const ModalRoot = forwardRef<HTMLDivElement, ModalProps>(function Modal(
  { className, children, withDialog = true, dialogProps, size = 'md', ...rest },
  ref,
) {
  return (
    <ModalOverlay
      className={composeRenderPropsClassName(undefined, classes.overlay)}
      {...rest}
    >
      <AriaModal
        ref={ref}
        data-size={size}
        className={composeRenderPropsClassName(className, classes.modal)}
      >
        {withDialog ? (
          <Dialog className={classes.dialog} {...dialogProps}>
            {children as React.ReactNode}
          </Dialog>
        ) : (
          (children as React.ReactNode)
        )}
      </AriaModal>
    </ModalOverlay>
  );
});

ModalRoot.displayName = 'Modal';

export const ModalHeader = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  function ModalHeader({ className, ...rest }, ref) {
    return (
      <div
        ref={ref}
        className={[classes.header, className].filter(Boolean).join(' ')}
        {...rest}
      />
    );
  },
);
ModalHeader.displayName = 'Modal.Header';

export const ModalBody = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  function ModalBody({ className, ...rest }, ref) {
    return (
      <div
        ref={ref}
        className={[classes.body, className].filter(Boolean).join(' ')}
        {...rest}
      />
    );
  },
);
ModalBody.displayName = 'Modal.Body';

export const ModalFooter = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  function ModalFooter({ className, ...rest }, ref) {
    return (
      <div
        ref={ref}
        className={[classes.footer, className].filter(Boolean).join(' ')}
        {...rest}
      />
    );
  },
);
ModalFooter.displayName = 'Modal.Footer';

export const Modal = Object.assign(ModalRoot, {
  Header: ModalHeader,
  Body: ModalBody,
  Footer: ModalFooter,
});
