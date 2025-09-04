import React, { useEffect } from 'react';
import styled from 'styled-components';
import { RouteComponentProps } from '@reach/router';

import useLabelInfoCtx from '../../store/labelInfo/context';
import { LabelInfoForm } from '../../components/Form/LabelInfoForm';
import { PageWrapper } from '../../components/PageWrapper';
import { IReactComProps } from '../../utils/types';
import { LoadingAnimation } from '../../ui/LoadingAnimation';
import { fetchOneLabelInfo, updateLabelInfo, removeLabelInfo } from '../../store/labelInfo/actions';
import { AsyncButton } from '../../ui/Button';
import { useToast, TOAST_NOTIFI_TIMEOUT } from '../../store/application/context';
import { ToastType } from '../../ui/Toast';
import { LoginValidator } from '../../components/LoginValidator';
import { getResErrMsg, IErrRes } from '../../utils/resError';

interface ILabelInfoEditPageProps extends IReactComProps, RouteComponentProps {
  id?: string;
}

export const LabelInfoEditPage = ({ id = '', ...props }: ILabelInfoEditPageProps) => {
  const labelInfoCtx = useLabelInfoCtx();
  const [labelInfoState] = labelInfoCtx;
  const labelInfo = labelInfoState.pagination.source[id];
  const pushToast = useToast();

  useEffect(() => {
    fetchOneLabelInfo(labelInfoCtx, id);
  }, [id]);

  const handleSubmit = async (data: any) => {
    const res = await updateLabelInfo(labelInfoCtx, data);
    res.status === 200
      ? pushToast('更新欄位定義成功', ToastType.success, TOAST_NOTIFI_TIMEOUT)
      : pushToast(`更新欄位定義失敗\n${getResErrMsg(res.data as IErrRes)}`, ToastType.error);
  };

  const handleRemove = async () => {
    const res = await removeLabelInfo(labelInfoCtx, labelInfo.id);

    if (res.status !== 204) {
      pushToast(`刪除欄位定義失敗\n${getResErrMsg(res.data as IErrRes)}`, ToastType.error);
      return;
    }
    pushToast('刪除欄位定義成功', ToastType.success, TOAST_NOTIFI_TIMEOUT);
    props.navigate && props.navigate(`/admin/labelInfo`, { replace: true });
  };

  const handleCancel = () => {
    props.navigate && props.navigate(`/admin/labelInfo`, { replace: true });
  };

  return (
    <PageWrapper
      title="編輯欄位定義"
      topBarRightBtn={{
        to: '/admin/labelInfo',
        text: '回列表',
      }}>
      <LoginValidator requireLogin={true} expectScopes={['labelInfo', 'labelInfo:admin']}>
        {Boolean(labelInfo) ? (
          <>
            <LabelInfoForm
              isUpdateForm={true}
              initVal={labelInfo}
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
