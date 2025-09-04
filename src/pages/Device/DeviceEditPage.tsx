import React, { useEffect } from 'react';
import { RouteComponentProps } from '@reach/router';

import useDeviceCtx from '../../store/device/context';
import { DeviceForm } from '../../components/Form/DeviceForm';
import { PageWrapper } from '../../components/PageWrapper';
import { IReactComProps } from '../../utils/types';
import { LoadingAnimation } from '../../ui/LoadingAnimation';
import { fetchOneDevice, updateDevice, removeDevice } from '../../store/device/actions';
import styled from 'styled-components';
import { AsyncButton } from '../../ui/Button';
import { useToast, TOAST_NOTIFI_TIMEOUT } from '../../store/application/context';
import { ToastType } from '../../ui/Toast';
import { fetchDeviceInfos, genDeviceInfoPageKey } from '../../store/deviceInfo/actions';
import useDeviceInfoCtx from '../../store/deviceInfo/context';
import { getPageByKey } from '../../store/pagination';
import { LoginValidator } from '../../components/LoginValidator';
import { getResErrMsg, IErrRes } from '../../utils/resError';

interface IDeviceEditPageProps extends IReactComProps, RouteComponentProps {
  id?: string;
}

export const DeviceEditPage = ({ id = '', ...props }: IDeviceEditPageProps) => {
  const deviceCtx = useDeviceCtx();
  const deviceInfoCtx = useDeviceInfoCtx();
  const [deviceState] = deviceCtx;
  const [deviceInfoState] = deviceInfoCtx;
  const device = deviceState.pagination.source[id];
  const deviceType = device && device.type;
  const deviceInfos = getPageByKey(deviceInfoState.pagination, genDeviceInfoPageKey({ deviceType }));
  const pushToast = useToast();

  useEffect(() => {
    fetchOneDevice(deviceCtx, id);
  }, [id]);

  useEffect(() => {
    fetchDeviceInfos(deviceInfoCtx, { deviceType });
  }, [deviceType]);

  const handleSubmit = async (data: any) => {
    const res = await updateDevice(deviceCtx, data);
    res.status === 200
      ? pushToast('更新裝置成功', ToastType.success, TOAST_NOTIFI_TIMEOUT)
      : pushToast(`更新裝置失敗\n${getResErrMsg(res.data as IErrRes)}`, ToastType.error);
  };

  const handleRemove = async () => {
    const res = await removeDevice(deviceCtx, device.id);
    if (res.status !== 204) {
      pushToast(`刪除裝置失敗\n${getResErrMsg(res.data as IErrRes)}`, ToastType.error);
      return;
    }
    pushToast('刪除裝置成功', ToastType.success, TOAST_NOTIFI_TIMEOUT);
    props.navigate && props.navigate(`/admin/device`, { replace: true });
  };

  const handleCancel = () => {
    props.navigate && props.navigate(`/admin/device`, { replace: true });
  };

  return (
    <PageWrapper
      title="編輯裝置"
      topBarRightBtn={{
        to: '/admin/device',
        text: '回列表',
      }}>
      <LoginValidator requireLogin={true} expectScopes={['device', 'device:admin']}>
        {Boolean(device) ? (
          <>
            <DeviceForm
              initVal={device}
              isUpdateForm={true}
              deviceInfos={deviceInfos}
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
