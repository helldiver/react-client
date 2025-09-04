import React from 'react';
import { Link } from '@reach/router';

import { Button } from '../../ui/Button';
import { Table, TableRow, TableCell } from '../../ui/Table';

import { fmtDate } from '../../utils/date';
import { IReactComProps } from '../../utils/types';

import { ILabel } from '../../interface/Label';

interface ILabelListProps extends IReactComProps {
  labelList: ILabel[];
}

const LabelListHeader = () => (
  <TableRow>
    <TableCell>空間編號</TableCell>
    <TableCell>空間名稱</TableCell>
    <TableCell>建立日期</TableCell>
    <TableCell>操作</TableCell>
  </TableRow>
);

export function LabelList({ labelList }: ILabelListProps) {
  return (
    <Table HeaderRow={LabelListHeader()}>
      {Array.isArray(labelList) &&
        labelList.map((s, i) => (
          <TableRow key={i}>
            <TableCell>{s.info.spaceUid}</TableCell>
            <TableCell>{s.info.spaceName}</TableCell>
            <TableCell>{fmtDate('YYYY / MM / DD', s.createdAt)}</TableCell>
            <TableCell>
              <Link to={`/admin/space/${s.id}`}>
                <Button>修改</Button>
              </Link>
            </TableCell>
          </TableRow>
        ))}
    </Table>
  );
}
