/**
 * Autocomplete = ComboBox with built-in filter logic.
 * Re-exported with default `defaultFilter` so consumers don't have to wire it themselves.
 */
import { forwardRef } from 'react';
import {
  ComboBox as AriaComboBox,
  useFilter,
  type ComboBoxProps as AriaComboBoxProps,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './Autocomplete.module.css';

export interface AutocompleteProps<T extends object> extends Omit<
  AriaComboBoxProps<T>,
  'children' | 'defaultFilter'
> {
  children?: React.ReactNode;
  filter?: AriaComboBoxProps<T>['defaultFilter'];
}

function AutocompleteInner<T extends object>(
  { className, children, filter, ...rest }: AutocompleteProps<T>,
  ref: React.ForwardedRef<HTMLDivElement>,
) {
  const { contains } = useFilter({ sensitivity: 'base' });
  return (
    <AriaComboBox
      ref={ref}
      defaultFilter={filter ?? ((textValue, input) => contains(textValue, input))}
      className={composeRenderPropsClassName(className, classes.root)}
      {...rest}
    >
      {children}
    </AriaComboBox>
  );
}

export const Autocomplete = forwardRef(AutocompleteInner) as <T extends object>(
  props: AutocompleteProps<T> & { ref?: React.ForwardedRef<HTMLDivElement> },
) => React.ReactElement;
