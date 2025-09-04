import React from 'react';
import styled from 'styled-components';
import { Link } from '@reach/router';
import { Button } from '../../ui/Button';
import { Table, TableRow, TableCell } from '../../ui/Table';
import { IReactComProps } from '../../utils/types';
import { fmtDate } from '../../utils/date';
import { ILabel } from '../../interface/Label';
import { IDeviceInfo, InfoType, IDeviceInfoDoc } from '../../interface/DeviceInfo';
import { IDevice, deviceTypeTranslate, IDeviceDoc } from '../../interface/Device';

interface ILabelMap {
  [key: string]: ILabel;
}

interface IDevicMap {
  [key: string]: IDevice;
}

interface IDeviceListProps extends IReactComProps {
  devices: IDeviceDoc[];
  generalInfos: IDeviceInfoDoc[];
  labelMap: ILabelMap;
  deviceMap: IDevicMap;
}

const DeviceListHeader = (generalInfos: IDeviceInfo[]) => (
  <TableRow>
    <TableCell>編號</TableCell>
    <TableCell>名稱</TableCell>
    <TableCell>類型</TableCell>
    {generalInfos.map(({ name }, i) => (
      <TableCell key={i}>{name}</TableCell>
    ))}
    <TableCell>建立日期</TableCell>
    <TableCell>操作</TableCell>
  </TableRow>
);

export class DeviceList extends React.Component<IDeviceListProps> {
  public render() {
    const { devices, generalInfos } = this.props;
    return (
      <Table HeaderRow={DeviceListHeader(generalInfos)}>
        {Array.isArray(devices) &&
          devices.map((d, i) => (
            <TableRow key={i}>
              <TableCell>{d.uid}</TableCell>
              <TableCell>{d.name}</TableCell>
              <TableCell>{deviceTypeTranslate(d.type)}</TableCell>
              {generalInfos.map((info, i) => {
                const value = d.info && d.info[info.key];
                return this.renderValue(info.type, value, i);
              })}
              <TableCell>{fmtDate('YYYY / MM /DD', d.createdAt)}</TableCell>
              <TableCell>
                <Link to={`/admin/device/${d.id}`}>
                  <Button>修改</Button>
                </Link>
              </TableCell>
            </TableRow>
          ))}
      </Table>
    );
  }

  private getSpaceName = (v: string) => {
    const spaceMap = this.props.labelMap;
    return (spaceMap[v] && spaceMap[v].info && spaceMap[v].info.spaceName) || v;
  };

  private getDeviceName = (v: string) => {
    const spaceMap = this.props.deviceMap;
    return spaceMap[v] && spaceMap[v].name;
  };

  private renderValue = (type: InfoType, val: any, i: number) => {
    if (!val && val !== false && val !== 0) {
      return (
        <TableCell key={i}>
          <NoInfoText>無資料</NoInfoText>
        </TableCell>
      );
    }

    let valText: any;

    switch (type) {
      case InfoType.boolean:
        valText = val ? '是' : '否';
        break;
      case InfoType.stringArr:
        valText = val.join(',');
        break;
      case InfoType.date:
        valText = fmtDate('YYYY/MM/DD', val);
        break;
      case InfoType.spaceId:
        valText = this.getSpaceName(val);
      case InfoType.spaceIdArr:
        valText = val.map(this.getSpaceName).join(',');
        break;
      case InfoType.deviceId:
        valText = this.getDeviceName(val);
        break;
      case InfoType.deviceIdArr:
        valText = val.map(this.getDeviceName).join(',');
        break;
      case InfoType.number:
      case InfoType.string:
      default:
        valText = val;
    }

    return <TableCell key={i}>{valText}</TableCell>;
  };
}

const NoInfoText = styled.span`
  opacity: 0.3;
`;
