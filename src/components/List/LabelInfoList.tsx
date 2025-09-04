import React from 'react';
import { Link } from '@reach/router';

import { Button } from '../../ui/Button';
import { Table, TableRow, TableCell } from '../../ui/Table';

import { fmtDate } from '../../utils/date';
import { IReactComProps } from '../../utils/types';

import { ILabelInfo, infoTypeTranslate } from '../../interface/LabelInfo';

interface ILabelInfoListProps extends IReactComProps {
  labelInfos: ILabelInfo[];
}

const LabelInfoListHeader = () => (
  <TableRow>
    <TableCell>鍵值</TableCell>
    <TableCell>名稱</TableCell>
    <TableCell>類型</TableCell>
    <TableCell>建立日期</TableCell>
    <TableCell>操作</TableCell>
  </TableRow>
);

export function LabelInfoList({ labelInfos }: ILabelInfoListProps) {
  return (
    <Table HeaderRow={LabelInfoListHeader()}>
      {Array.isArray(labelInfos) &&
        labelInfos.map((d, i) => (
          <TableRow key={i}>
            <TableCell>{d.key}</TableCell>
            <TableCell>{d.name || '-'}</TableCell>
            <TableCell>{infoTypeTranslate(d.type)}</TableCell>
            <TableCell>{fmtDate('YYYY / MM / DD', d.createdAt)}</TableCell>
            <TableCell>
              <Link to={`/admin/labelInfo/${d.id}`}>
                <Button>修改</Button>
              </Link>
            </TableCell>
          </TableRow>
        ))}
    </Table>
  );
}
