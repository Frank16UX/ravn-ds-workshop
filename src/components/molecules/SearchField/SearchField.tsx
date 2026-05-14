import { forwardRef } from 'react';
import {
  SearchField as AriaSearchField,
  type SearchFieldProps as AriaSearchFieldProps,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './SearchField.module.css';

export interface SearchFieldProps extends AriaSearchFieldProps {}

export const SearchField = forwardRef<HTMLDivElement, SearchFieldProps>(
  function SearchField({ className, ...rest }, ref) {
    return (
      <AriaSearchField
        ref={ref}
        className={composeRenderPropsClassName(className, classes.root)}
        {...rest}
      />
    );
  },
);

SearchField.displayName = 'SearchField';
