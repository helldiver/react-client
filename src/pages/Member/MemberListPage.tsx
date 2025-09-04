import React, { useEffect } from 'react';
import { RouteComponentProps } from '@reach/router';
import { PageWrapper } from '../../components/PageWrapper';
import { MemberList } from '../../components/List/MemberList';
import { IReactComProps } from '../../utils/types';
import useMemberCtx from '../../store/member/context';
import { fetchMembers, genMemberPageKey } from '../../store/member/actions';
import { getPageByKey } from '../../store/pagination';
import { LoginValidator } from '../../components/LoginValidator';

interface IMemberListPageProps extends IReactComProps, RouteComponentProps {}

export const MemberListPage = (props: IMemberListPageProps) => {
  const pageKey = genMemberPageKey();
  const memberCtx = useMemberCtx();
  const [memberState] = memberCtx;
  const members = getPageByKey(memberState.pagination, pageKey);

  useEffect(() => {
    fetchMembers(memberCtx);
  }, [pageKey]);

  return (
    <PageWrapper
      title="帳號列表"
      topBarRightBtn={{
        to: '/admin/member/new',
        text: '新增帳號',
      }}>
      <LoginValidator requireLogin={true} expectScopes={['member', 'member:admin']}>
        <MemberList members={members} />
      </LoginValidator>
    </PageWrapper>
  );
};
