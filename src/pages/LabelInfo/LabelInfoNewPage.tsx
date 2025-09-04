import React from 'react';
import { RouteComponentProps } from '@reach/router';

import useLabelInfoCtx from '../../store/labelInfo/context';
import { LabelInfoForm } from '../../components/Form/LabelInfoForm';
import { PageWrapper } from '../../components/PageWrapper';
import { IReactComProps } from '../../utils/types';
import { createLabelInfo } from '../../store/labelInfo/actions';
import { InfoType, ILabelInfoDoc } from '../../interface/LabelInfo';
import { useToast } from '../../store/application/context';
import { ToastType } from '../../ui/Toast';
import { LoginValidator } from '../../components/LoginValidator';
import { getResErrMsg, IErrRes } from '../../utils/resError';

const DEFAULT_LABEL = {
  labelType: '',
  key: '',
  name: '',
  type: InfoType.number,
  index: 1,
  isRequired: false,
  visibleOnTable: false,
  enums: [],
};

interface ILabelInfoNewPageProps extends IReactComProps, RouteComponentProps {
  id?: string;
}

export const LabelInfoNewPage = ({ id = '', ...props }: ILabelInfoNewPageProps) => {
  const labelInfoCtx = useLabelInfoCtx();
  const pushToast = useToast();

  const handleSubmit = async (data: any) => {
    const res = await createLabelInfo(labelInfoCtx, data);
    if (res.status !== 201) {
      pushToast(`建立欄位定義失敗\n${getResErrMsg(res.data as IErrRes)}`, ToastType.error);
      return;
    }
    pushToast('建立欄位定義成功', ToastType.success);
    props.navigate && props.navigate(`/admin/labelInfo/${(res.data as ILabelInfoDoc).id}`, { replace: true });
  };

  const handleCancel = () => {
    props.navigate && props.navigate(`/admin/labelInfo`, { replace: true });
  };

  return (
    <PageWrapper
      title="新增欄位定義"
      topBarRightBtn={{
        to: '/admin/labelInfo',
        text: '回列表',
      }}>
      <LoginValidator requireLogin={true} expectScopes={['labelInfo', 'labelInfo:admin']}>
        <LabelInfoForm
          initVal={{ ...DEFAULT_LABEL }}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          submitText="儲存修改"
          cancelText="取消"
        />
      </LoginValidator>
    </PageWrapper>
  );
};
