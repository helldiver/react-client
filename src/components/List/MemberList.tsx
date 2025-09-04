import React from 'react';
import { Link } from '@reach/router';

import { Button } from '../../ui/Button';
import { Table, TableRow, TableCell } from '../../ui/Table';

import { fmtDate } from '../../utils/date';
import { IReactComProps } from '../../utils/types';

import { IMember } from '../../interface/Member';

interface IMemberListProps extends IReactComProps {
  members: IMember[];
}

const MemberListHeader = () => (
  <TableRow>
    <TableCell>帳號</TableCell>
    <TableCell>建立日期</TableCell>
    <TableCell>操作</TableCell>
  </TableRow>
);

export function MemberList({ members }: IMemberListProps) {
  return (
    <Table HeaderRow={MemberListHeader()}>
      {Array.isArray(members) &&
        members.map((m, i) => (
          <TableRow key={i}>
            <TableCell>{m.username}</TableCell>
            <TableCell>{fmtDate('YYYY / MM / DD', m.createdAt)}</TableCell>
            <TableCell>
              <Link to={`/admin/member/${m.id}`}>
                <Button>編輯</Button>
              </Link>
            </TableCell>
          </TableRow>
        ))}
    </Table>
  );
}
