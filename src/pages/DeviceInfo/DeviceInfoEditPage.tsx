import React, { useEffect } from 'react';
import styled from 'styled-components';
import { RouteComponentProps } from '@reach/router';

import useDeviceInfoCtx from '../../store/deviceInfo/context';
import { DeviceInfoForm } from '../../components/Form/DeviceInfoForm';
import { PageWrapper } from '../../components/PageWrapper';
import { IReactComProps } from '../../utils/types';
import { LoadingAnimation } from '../../ui/LoadingAnimation';
import { fetchOneDeviceInfo, updateDeviceInfo, removeDeviceInfo } from '../../store/deviceInfo/actions';
import { AsyncButton } from '../../ui/Button';
import { useToast, TOAST_NOTIFI_TIMEOUT } from '../../store/application/context';
import { ToastType } from '../../ui/Toast';
import { LoginValidator } from '../../components/LoginValidator';
import { getResErrMsg, IErrRes } from '../../utils/resError';

interface IDeviceInfoEditPageProps extends IReactComProps, RouteComponentProps {
  id?: string;
}

export const DeviceInfoEditPage = ({ id = '', ...props }: IDeviceInfoEditPageProps) => {
  const deviceInfoCtx = useDeviceInfoCtx();
  const [deviceInfoState] = deviceInfoCtx;
  const deviceInfo = deviceInfoState.pagination.source[id];
  const pushToast = useToast();

  useEffect(() => {
    fetchOneDeviceInfo(deviceInfoCtx, id);
  }, [id]);

  const handleSubmit = async (data: any) => {
    const res = await updateDeviceInfo(deviceInfoCtx, data);
    res.status === 200
      ? pushToast('更新欄位定義成功', ToastType.success, TOAST_NOTIFI_TIMEOUT)
      : pushToast(`更新欄位定義失敗\n${getResErrMsg(res.data as IErrRes)}`, ToastType.error);
  };

  const handleRemove = async () => {
    const res = await removeDeviceInfo(deviceInfoCtx, deviceInfo.id);
    if (res.status !== 204) {
      pushToast(`刪除欄位定義失敗\n${getResErrMsg(res.data as IErrRes)}`, ToastType.error);
      return;
    }
    pushToast('刪除欄位定義成功', ToastType.success, TOAST_NOTIFI_TIMEOUT);
    props.navigate && props.navigate(`/admin/deviceInfo`, { replace: true });
  };

  const handleCancel = () => {
    props.navigate && props.navigate(`/admin/deviceInfo`, { replace: true });
  };

  return (
    <PageWrapper
      title="編輯欄位定義"
      topBarRightBtn={{
        to: '/admin/deviceInfo',
        text: '回列表',
      }}>
      <LoginValidator requireLogin={true} expectScopes={['deviceInfo', 'deviceInfo:admin']}>
        {Boolean(deviceInfo) ? (
          <>
            <DeviceInfoForm
              isUpdateForm={true}
              initVal={deviceInfo}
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
