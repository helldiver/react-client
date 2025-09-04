import React, { useEffect, useState } from 'react';
import { RouteComponentProps } from '@reach/router';
import { PageWrapper } from '../../components/PageWrapper';
import { DeviceInfoList } from '../../components/List/DeviceInfoList';
import { DeviceInfoFilterForm } from '../../components/Form/DeviceInfoFilterForm';
import { IReactComProps } from '../../utils/types';
import useDeviceInfoCtx from '../../store/deviceInfo/context';
import { fetchDeviceInfos, genDeviceInfoPageKey, IDeviceInfoListQuery } from '../../store/deviceInfo/actions';
import { getPageByKey } from '../../store/pagination';
import { LoginValidator } from '../../components/LoginValidator';

interface IDeviceInfoListPageProps extends IReactComProps, RouteComponentProps {}

const DEFAULT_QUERY = {
  name: '',
  key: '',
};

export const DeviceInfoListPage = (props: IDeviceInfoListPageProps) => {
  const [query, setQuery] = useState<IDeviceInfoListQuery>();
  const pageKey = genDeviceInfoPageKey(query);
  const deviceInfoCtx = useDeviceInfoCtx();
  const [deviceInfoState] = deviceInfoCtx;
  const deviceInfos = getPageByKey(deviceInfoState.pagination, pageKey);

  useEffect(() => {
    fetchDeviceInfos(deviceInfoCtx, query);
  }, [pageKey]);

  const handleSubmit = (q: IDeviceInfoListQuery) => {
    setQuery(q);
  };

  return (
    <PageWrapper
      title="欄位定義列表"
      topBarRightBtn={{
        to: '/admin/deviceInfo/new',
        text: '新增資訊定義',
      }}>
      <LoginValidator requireLogin={true} expectScopes={['deviceInfo', 'deviceInfo:admin']}>
        <DeviceInfoFilterForm onSubmit={handleSubmit} initVal={DEFAULT_QUERY} submitText="查詢裝置訊息" />
        <DeviceInfoList deviceInfos={deviceInfos} />
      </LoginValidator>
    </PageWrapper>
  );
};
