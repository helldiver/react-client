import React from 'react';
import { RouteComponentProps } from '@reach/router';

import useMemberCtx from '../../store/member/context';
import { MemberForm } from '../../components/Form/MemberForm';
import { PageWrapper } from '../../components/PageWrapper';
import { IReactComProps } from '../../utils/types';
import { createMember } from '../../store/member/actions';
import { useToast } from '../../store/application/context';
import { ToastType } from '../../ui/Toast';
import { LoginValidator } from '../../components/LoginValidator';
import { getResErrMsg, IErrRes } from '../../utils/resError';
import { IMemberDoc } from '../../interface/Member';

const DEFAULT_MEMBER = {
  username: '',
};

interface IMemberNewPageProps extends IReactComProps, RouteComponentProps {
  id?: string;
}

export const MemberNewPage = ({ id = '', ...props }: IMemberNewPageProps) => {
  const memberCtx = useMemberCtx();
  const pushToast = useToast();

  const handleSubmit = async (data: any) => {
    const res = await createMember(memberCtx, data);
    if (res.status !== 201) {
      pushToast(`建立帳號失敗\n${getResErrMsg(res.data as IErrRes)}`, ToastType.error);
      return;
    }
    props.navigate && props.navigate(`/admin/member/${(res.data as IMemberDoc).id}`, { replace: true });
  };

  const handleCancel = () => {
    props.navigate && props.navigate(`/admin/member`, { replace: true });
  };

  return (
    <PageWrapper
      title="新增帳號"
      topBarRightBtn={{
        to: '/admin/member',
        text: '回列表',
      }}>
      <LoginValidator requireLogin={true} expectScopes={['member', 'member:admin']}>
        <MemberForm
          initVal={{ ...DEFAULT_MEMBER }}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          submitText="儲存修改"
          cancelText="取消"
        />
      </LoginValidator>
    </PageWrapper>
  );
};
