import { forwardRef } from 'react';
import {
  Table as AriaTable,
  TableHeader as AriaTableHeader,
  TableBody as AriaTableBody,
  Row as AriaRow,
  Column as AriaColumn,
  Cell as AriaCell,
  type TableProps as AriaTableProps,
  type TableHeaderProps,
  type TableBodyProps,
  type RowProps,
  type ColumnProps,
  type CellProps,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './Table.module.css';

export interface TableProps extends AriaTableProps {}

const TableRoot = forwardRef<HTMLTableElement, TableProps>(function Table(
  { className, ...rest },
  ref,
) {
  return (
    <AriaTable
      ref={ref}
      className={[classes.root, className].filter(Boolean).join(' ')}
      {...rest}
    />
  );
});
TableRoot.displayName = 'Table';

export function TableHeader<T extends object>(props: TableHeaderProps<T>) {
  const { className, ...rest } = props;
  return (
    <AriaTableHeader
      className={
        [classes.header, className].filter(Boolean).join(' ') as TableHeaderProps<T>['className']
      }
      {...rest}
    />
  );
}

export function TableBody<T extends object>(props: TableBodyProps<T>) {
  const { className, ...rest } = props;
  return (
    <AriaTableBody
      className={
        composeRenderPropsClassName(className, classes.body) as TableBodyProps<T>['className']
      }
      {...rest}
    />
  );
}

export function TableRow<T extends object>(props: RowProps<T>) {
  const { className, ...rest } = props;
  return (
    <AriaRow
      className={composeRenderPropsClassName(className, classes.row) as RowProps<T>['className']}
      {...rest}
    />
  );
}

export const TableColumn = forwardRef<HTMLTableCellElement, ColumnProps>(function TableColumn(
  { className, ...rest },
  ref,
) {
  return (
    <AriaColumn
      ref={ref}
      className={composeRenderPropsClassName(className, classes.column)}
      {...rest}
    />
  );
});
TableColumn.displayName = 'Table.Column';

export const TableCell = forwardRef<HTMLTableCellElement, CellProps>(function TableCell(
  { className, ...rest },
  ref,
) {
  return (
    <AriaCell
      ref={ref}
      className={composeRenderPropsClassName(className, classes.cell)}
      {...rest}
    />
  );
});
TableCell.displayName = 'Table.Cell';

export const Table = Object.assign(TableRoot, {
  Header: TableHeader,
  Body: TableBody,
  Row: TableRow,
  Column: TableColumn,
  Cell: TableCell,
});
