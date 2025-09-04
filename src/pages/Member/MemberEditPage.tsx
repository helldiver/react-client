import React, { useEffect } from 'react';
import styled from 'styled-components';
import { RouteComponentProps } from '@reach/router';

import useMemberCtx from '../../store/member/context';
import { MemberForm } from '../../components/Form/MemberForm';
import { PageWrapper } from '../../components/PageWrapper';
import { IReactComProps } from '../../utils/types';
import { LoadingAnimation } from '../../ui/LoadingAnimation';
import { fetchOneMember, updateMember, removeMember } from '../../store/member/actions';
import { AsyncButton } from '../../ui/Button';
import { useToast, TOAST_NOTIFI_TIMEOUT } from '../../store/application/context';
import { ToastType } from '../../ui/Toast';
import { LoginValidator } from '../../components/LoginValidator';
import { getResErrMsg, IErrRes } from '../../utils/resError';

interface IMemberEditPageProps extends IReactComProps, RouteComponentProps {
  id?: string;
}

const DEFAULT_VAL = {
  password: '',
  passwordCheck: '',
};

export const MemberEditPage = ({ id = '', ...props }: IMemberEditPageProps) => {
  const memberCtx = useMemberCtx();
  const [memberState] = memberCtx;
  const member = memberState.pagination.source[id];
  const pushToast = useToast();

  useEffect(() => {
    fetchOneMember(memberCtx, id);
  }, [id]);

  const handleSubmit = async (data: any) => {
    const res = await updateMember(memberCtx, data);
    res.status === 200
      ? pushToast('更新帳號成功', ToastType.success, TOAST_NOTIFI_TIMEOUT)
      : pushToast(`更新帳號失敗\n${getResErrMsg(res.data as IErrRes)}`, ToastType.error);
  };

  const handleRemove = async () => {
    const res = await removeMember(memberCtx, member.id);
    if (res.status !== 204) {
      pushToast(`刪除帳號失敗\n${getResErrMsg(res.data as IErrRes)}`, ToastType.error);
      return;
    }
    pushToast('刪除帳號成功', ToastType.success, TOAST_NOTIFI_TIMEOUT);
    props.navigate && props.navigate(`/admin/member`, { replace: true });
  };

  const handleCancel = () => {
    props.navigate && props.navigate(`/admin/member`, { replace: true });
  };

  return (
    <PageWrapper
      title="編輯帳號"
      topBarRightBtn={{
        to: '/admin/member',
        text: '回列表',
      }}>
      <LoginValidator requireLogin={true} expectScopes={['member', 'member:admin']}>
        {Boolean(member) ? (
          <>
            <MemberForm
              isUpdateForm={true}
              initVal={{
                ...member,
                ...DEFAULT_VAL,
              }}
              onSubmit={handleSubmit}
              onCancel={handleCancel}
              submitText="儲存修改"
              cancelText="取消"
            />
            <OptWrapper>
              <AsyncButton color="secondary" onClick={handleRemove}>
                刪除
              </AsyncButton>
            </OptWrapper>
          </>
        ) : (
          <LoadingAnimation />
        )}
      </LoginValidator>
    </PageWrapper>
  );
};

const OptWrapper = styled.div`
  padding: 8px 4px;
`;
