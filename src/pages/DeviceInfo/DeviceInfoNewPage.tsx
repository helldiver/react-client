import React from 'react';
import { RouteComponentProps } from '@reach/router';

import useDeviceInfoCtx from '../../store/deviceInfo/context';
import { DeviceInfoForm } from '../../components/Form/DeviceInfoForm';
import { PageWrapper } from '../../components/PageWrapper';
import { IReactComProps } from '../../utils/types';
import { createDeviceInfo } from '../../store/deviceInfo/actions';
import { InfoType, IDeviceInfoDoc } from '../../interface/DeviceInfo';
import { useToast } from '../../store/application/context';
import { ToastType } from '../../ui/Toast';
import { LoginValidator } from '../../components/LoginValidator';
import { getResErrMsg, IErrRes } from '../../utils/resError';

const DEFAULT_DEVICEINFO = {
  deviceType: '',
  key: '',
  name: '',
  type: InfoType.number,
  index: 1,
  isRequired: false,
  visibleOnTable: false,
  enums: [],
};

interface IDeviceInfoNewPageProps extends IReactComProps, RouteComponentProps {
  id?: string;
}

export const DeviceInfoNewPage = ({ id = '', ...props }: IDeviceInfoNewPageProps) => {
  const deviceInfoCtx = useDeviceInfoCtx();
  const pushToast = useToast();

  const handleSubmit = async (data: any) => {
    const res = await createDeviceInfo(deviceInfoCtx, data);
    if (res.status !== 201) {
      pushToast(`建立欄位定義失敗\n${getResErrMsg(res.data as IErrRes)}`, ToastType.error);
      return;
    }
    pushToast('建立欄位定義成功', ToastType.success);
    props.navigate && props.navigate(`/admin/deviceInfo/${(res.data as IDeviceInfoDoc).id}`, { replace: true });
  };

  const handleCancel = () => {
    props.navigate && props.navigate(`/admin/deviceInfo`, { replace: true });
  };

  return (
    <PageWrapper
      title="新增欄位定義"
      topBarRightBtn={{
        to: '/admin/deviceInfo',
        text: '回列表',
      }}>
      <LoginValidator requireLogin={true} expectScopes={['deviceInfo', 'deviceInfo:admin']}>
        <DeviceInfoForm
          initVal={{ ...DEFAULT_DEVICEINFO }}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          submitText="儲存修改"
          cancelText="取消"
        />
      </LoginValidator>
    </PageWrapper>
  );
};
