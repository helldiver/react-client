import React, { useEffect } from 'react';
import { RouteComponentProps } from '@reach/router';

import useLabelCtx from '../../store/label/context';
import { SpaceForm } from '../../components/Form/SpaceForm';
import { PageWrapper } from '../../components/PageWrapper';
import { IReactComProps } from '../../utils/types';
import { createLabel } from '../../store/label/actions';
import { useToast, TOAST_NOTIFI_TIMEOUT } from '../../store/application/context';
import { ToastType } from '../../ui/Toast';
import { LabelType, ILabel, ILabelDoc } from '../../interface/Label';
import { LoginValidator } from '../../components/LoginValidator';
import { getResErrMsg, IErrRes } from '../../utils/resError';
import useLabelInfoCtx from '../../store/labelInfo/context';
import { getPageByKey } from '../../store/pagination';
import { genLabelInfoPageKey, fetchLabelInfos } from '../../store/labelInfo/actions';

const DEFAULT_DEVICE = {
  info: {
    spaceUid: '',
    spaceName: '',
  },
};

interface ISpaceNewPageProps extends IReactComProps, RouteComponentProps {
  id?: string;
}

export const SpaceNewPage = ({ id = '', ...props }: ISpaceNewPageProps) => {
  const labelCtx = useLabelCtx();
  const pushToast = useToast();
  const labelInfoCtx = useLabelInfoCtx();

  const [labelInfoState] = labelInfoCtx;
  const labelInfoPagekey = genLabelInfoPageKey({});
  const labelInfos = getPageByKey(labelInfoState.pagination, labelInfoPagekey);

  useEffect(() => {
    fetchLabelInfos(labelInfoCtx);
  }, []);

  const handleSubmit = async (data: ILabel) => {
    const res = await createLabel(labelCtx, LabelType.space, data);
    if (res.status !== 201) {
      pushToast(`建立失敗\n${getResErrMsg(res.data as IErrRes)}`, ToastType.error);
      return;
    }
    pushToast('建立成功', ToastType.success, TOAST_NOTIFI_TIMEOUT);
    props.navigate && props.navigate(`/admin/space/${(res.data as ILabelDoc).id}`, { replace: true });
  };

  const handleCancel = () => {
    props.navigate && props.navigate(`/admin/space`, { replace: true });
  };

  return (
    <PageWrapper
      title="新增空間"
      topBarRightBtn={{
        to: '/admin/space',
        text: '回列表',
      }}>
      <LoginValidator requireLogin={true} expectScopes={['label', 'label:admin']}>
        <SpaceForm
          initVal={{ ...DEFAULT_DEVICE }}
          labelInfos={labelInfos}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          submitText="儲存修改"
          cancelText="取消"
        />
      </LoginValidator>
    </PageWrapper>
  );
};
