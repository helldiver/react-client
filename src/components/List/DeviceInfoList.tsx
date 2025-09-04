import React from 'react';
import { Link } from '@reach/router';

import { Button } from '../../ui/Button';
import { Table, TableRow, TableCell } from '../../ui/Table';

import { fmtDate } from '../../utils/date';
import { IReactComProps } from '../../utils/types';

import { IDeviceInfo, infoTypeTranslate } from '../../interface/DeviceInfo';

interface IDeviceInfoListProps extends IReactComProps {
  deviceInfos: IDeviceInfo[];
}

const DeviceInfoListHeader = () => (
  <TableRow>
    <TableCell>鍵值</TableCell>
    <TableCell>名稱</TableCell>
    <TableCell>類型</TableCell>
    <TableCell>建立日期</TableCell>
    <TableCell>操作</TableCell>
  </TableRow>
);

export function DeviceInfoList({ deviceInfos }: IDeviceInfoListProps) {
  return (
    <Table HeaderRow={DeviceInfoListHeader()}>
      {Array.isArray(deviceInfos) &&
        deviceInfos.map((d, i) => (
          <TableRow key={i}>
            <TableCell>{d.key}</TableCell>
            <TableCell>{d.name || '-'}</TableCell>
            <TableCell>{infoTypeTranslate(d.type)}</TableCell>
            <TableCell>{fmtDate('YYYY / MM / DD', d.createdAt)}</TableCell>
            <TableCell>
              <Link to={`/admin/deviceInfo/${d.id}`}>
                <Button>修改</Button>
              </Link>
            </TableCell>
          </TableRow>
        ))}
    </Table>
  );
}
