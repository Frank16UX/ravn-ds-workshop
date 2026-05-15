import { forwardRef } from 'react';
import {
  UNSTABLE_ToastRegion as ToastRegion,
  UNSTABLE_Toast as ToastPrimitive,
  UNSTABLE_ToastContent as ToastContent,
  UNSTABLE_ToastQueue as ToastQueue,
  Button,
  Text,
  type ToastRegionProps,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './Toast.module.css';

export type ToastVariant = 'info' | 'success' | 'warning' | 'danger';

export interface ToastMessage {
  title: string;
  description?: string;
  variant?: ToastVariant;
}

/** Shared toast queue. Call `toastQueue.add({ title, description, variant })` from anywhere. */
export const toastQueue = new ToastQueue<ToastMessage>({
  maxVisibleToasts: 5,
});

export interface ToastProviderProps
  extends Omit<ToastRegionProps<ToastMessage>, 'queue' | 'children'> {}

export const ToastProvider = forwardRef<HTMLDivElement, ToastProviderProps>(
  function ToastProvider({ className, ...rest }, ref) {
    return (
      <ToastRegion
        ref={ref}
        queue={toastQueue}
        className={composeRenderPropsClassName(className, classes.region)}
        {...rest}
      >
        {({ toast }) => (
          <ToastPrimitive
            toast={toast}
            data-variant={toast.content.variant ?? 'info'}
            className={classes.toast}
          >
            <ToastContent className={classes.content}>
              <Text slot="title" className={classes.title}>
                {toast.content.title}
              </Text>
              {toast.content.description ? (
                <Text slot="description" className={classes.description}>
                  {toast.content.description}
                </Text>
              ) : null}
            </ToastContent>
            <Button slot="close" className={classes.close} aria-label="Close">
              ×
            </Button>
          </ToastPrimitive>
        )}
      </ToastRegion>
    );
  },
);

ToastProvider.displayName = 'ToastProvider';
