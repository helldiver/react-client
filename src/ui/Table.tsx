import React from 'react';
import { default as MuiTable } from '@material-ui/core/Table';
import { default as MuiTableBody } from '@material-ui/core/TableBody';
import { default as MuiTableCell, TableCellProps } from '@material-ui/core/TableCell';
import { default as MuiTableHead } from '@material-ui/core/TableHead';
import { default as MuiTableRow, TableRowProps } from '@material-ui/core/TableRow';
import { IReactComProps } from '../utils/types';

interface ITableProps extends IReactComProps {
  HeaderRow: JSX.Element;
}

export function Table(props: ITableProps) {
  return (
    <MuiTable>
      <MuiTableHead>{props.HeaderRow}</MuiTableHead>
      <MuiTableBody>{props.children}</MuiTableBody>
    </MuiTable>
  );
}

export const TableRow = (props: IReactComProps & TableRowProps) => <MuiTableRow>{props.children}</MuiTableRow>;

export const TableCell = (props: IReactComProps & TableCellProps) => <MuiTableCell {...props}>{props.children}</MuiTableCell>;
