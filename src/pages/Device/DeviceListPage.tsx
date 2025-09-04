import React, { useEffect } from 'react';
import { RouteComponentProps } from '@reach/router';
import { PageWrapper } from '../../components/PageWrapper';
import { DeviceList } from '../../components/List/DeviceList';
import { IReactComProps } from '../../utils/types';
import useDeviceCtx from '../../store/device/context';
import { getPageByKey } from '../../store/pagination';
import { fetchDevices, genDevicePageKey } from '../../store/device/actions';
import { genDeviceInfoPageKey, fetchDeviceInfos, IDeviceInfoListQuery } from '../../store/deviceInfo/actions';
import useDeviceInfoCtx from '../../store/deviceInfo/context';
import useLabelCtx from '../../store/label/context';
import { fetchLabels } from '../../store/label/actions';
import { LabelType } from '../../interface/Label';
import { LoginValidator } from '../../components/LoginValidator';

interface IDeviceListPageProps extends IReactComProps, RouteComponentProps {}

const GENERAL_INFO_QUERY: IDeviceInfoListQuery = {
  visibleOnTable: true,
};

const pageKey = genDevicePageKey();
const generalInfoPageKey = genDeviceInfoPageKey(GENERAL_INFO_QUERY);

export const DeviceListPage = React.memo(
  (props: IDeviceListPageProps) => {
    const labelCtx = useLabelCtx();
    const deviceCtx = useDeviceCtx();
    const deviceInfoCtx = useDeviceInfoCtx();
    const [labelState] = labelCtx;
    const [deviceState] = deviceCtx;
    const [deviceInfoState] = deviceInfoCtx;

    useEffect(() => {
      fetchLabels(labelCtx, LabelType.space);
    }, []);
    useEffect(() => {
      fetchDevices(deviceCtx);
    }, [pageKey]);
    useEffect(() => {
      fetchDeviceInfos(deviceInfoCtx, GENERAL_INFO_QUERY);
    }, [generalInfoPageKey]);

    const devices = getPageByKey(deviceState.pagination, pageKey);
    const generalInfos = getPageByKey(deviceInfoState.pagination, generalInfoPageKey);

    return (
      <PageWrapper
        title="裝置列表"
        topBarRightBtn={{
          to: '/admin/device/new',
          text: '新增裝置',
        }}>
        <LoginValidator requireLogin={true} expectScopes={['device', 'device:admin']}>
          <DeviceList
            devices={devices}
            labelMap={labelState.pagination.source}
            deviceMap={deviceState.pagination.source}
            generalInfos={generalInfos}
          />
        </LoginValidator>
      </PageWrapper>
    );
  },
  () => true,
);
