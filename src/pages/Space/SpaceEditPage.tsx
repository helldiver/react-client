import React, { useEffect } from 'react';
import styled from 'styled-components';
import { RouteComponentProps } from '@reach/router';

import useLabelCtx from '../../store/label/context';
import { SpaceForm } from '../../components/Form/SpaceForm';
import { PageWrapper } from '../../components/PageWrapper';
import { IReactComProps } from '../../utils/types';
import { LoadingAnimation } from '../../ui/LoadingAnimation';
import { fetchOneLabel, updateLabel, removeLabel } from '../../store/label/actions';
import { AsyncButton } from '../../ui/Button';
import { useToast, TOAST_NOTIFI_TIMEOUT } from '../../store/application/context';
import { ToastType } from '../../ui/Toast';
import { LabelType } from '../../interface/Label';
import useLabelInfoCtx from '../../store/labelInfo/context';
import { getPageByKey } from '../../store/pagination';
import { genLabelInfoPageKey, fetchLabelInfos } from '../../store/labelInfo/actions';
import { LoginValidator } from '../../components/LoginValidator';
import { getResErrMsg, IErrRes } from '../../utils/resError';

interface ISpaceEditPageProps extends IReactComProps, RouteComponentProps {
  id?: string;
}

export const SpaceEditPage = ({ id = '', ...props }: ISpaceEditPageProps) => {
  const labelCtx = useLabelCtx();
  const labelInfoCtx = useLabelInfoCtx();
  const [labelState] = labelCtx;
  const [labelInfoState] = labelInfoCtx;
  const labelInfoPagekey = genLabelInfoPageKey({});
  const label = labelState.pagination.source[id];
  const labelInfos = getPageByKey(labelInfoState.pagination, labelInfoPagekey);
  const pushToast = useToast();

  useEffect(() => {
    fetchOneLabel(labelCtx, LabelType.space, id);
  }, [id]);

  useEffect(() => {
    fetchLabelInfos(labelInfoCtx);
  }, []);

  const handleSubmit = async (data: any) => {
    const res = await updateLabel(labelCtx, LabelType.space, data);
    res.status === 200
      ? pushToast('更新空間成功', ToastType.success, TOAST_NOTIFI_TIMEOUT)
      : pushToast(`更新空間失敗\n${getResErrMsg(res.data as IErrRes)}`, ToastType.error);
  };

  const handleRemove = async () => {
    const res = await removeLabel(labelCtx, LabelType.space, label.id);
    if (res.status !== 204) {
      pushToast(`刪除空間失敗\n${getResErrMsg(res.data as IErrRes)}`, ToastType.error);
      return;
    }
    pushToast('刪除空間成功', ToastType.success, TOAST_NOTIFI_TIMEOUT);
    props.navigate && props.navigate(`/admin/space`, { replace: true });
  };

  const handleCancel = () => {
    props.navigate && props.navigate(`/admin/space`, { replace: true });
  };

  return (
    <PageWrapper
      title="編輯空間"
      topBarRightBtn={{
        to: '/admin/space',
        text: '回列表',
      }}>
      <LoginValidator requireLogin={true} expectScopes={['label', 'label:admin']}>
        {Boolean(label) ? (
          <>
            <SpaceForm
              initVal={label}
              labelInfos={labelInfos}
              isUpdateForm={true}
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
