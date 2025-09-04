import React from 'react';
import { RouteComponentProps } from '@reach/router';

import useDeviceCtx from '../../store/device/context';
import { DeviceForm } from '../../components/Form/DeviceForm';
import { PageWrapper } from '../../components/PageWrapper';
import { IReactComProps } from '../../utils/types';
import { createDevice } from '../../store/device/actions';
import { useToast, TOAST_NOTIFI_TIMEOUT } from '../../store/application/context';
import { ToastType } from '../../ui/Toast';
import { LoginValidator } from '../../components/LoginValidator';
import { getResErrMsg, IErrRes } from '../../utils/resError';
import { IDeviceDoc } from '../../interface/Device';

const DEFAULT_DEVICE = {
  name: '',
  type: '',
};

interface IDeviceNewPageProps extends IReactComProps, RouteComponentProps {
  id?: string;
}

export const DeviceNewPage = ({ id = '', ...props }: IDeviceNewPageProps) => {
  const deviceCtx = useDeviceCtx();
  const pushToast = useToast();

  const handleSubmit = async (data: any) => {
    const res = await createDevice(deviceCtx, data);
    if (res.status !== 201) {
      pushToast(`建立裝置失敗\n${getResErrMsg(res.data as IErrRes)}`, ToastType.error);
      return;
    }
    pushToast('建立成功', ToastType.success, TOAST_NOTIFI_TIMEOUT);
    props.navigate && props.navigate(`/admin/device/${(res.data as IDeviceDoc).id}`, { replace: true });
  };

  const handleCancel = () => {
    props.navigate && props.navigate(`/admin/device`, { replace: true });
  };

  return (
    <PageWrapper
      title="新增裝置"
      topBarRightBtn={{
        to: '/admin/device',
        text: '回列表',
      }}>
      <LoginValidator requireLogin={true} expectScopes={['device', 'device:admin']}>
        <DeviceForm
          initVal={{ ...DEFAULT_DEVICE }}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          submitText="儲存修改"
          cancelText="取消"
        />
      </LoginValidator>
    </PageWrapper>
  );
};
