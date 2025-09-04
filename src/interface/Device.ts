import { ITimestamp } from './comm';
import { IDeviceInfo } from './DeviceInfo';
import { ISpace } from './Report';

export enum DeviceType {
  all = 'all',
  elecMeter = 'elecMeter',
  unknown = 'unknown',
}

export const DeviceTypeList = [DeviceType.all, DeviceType.elecMeter];

const DEVICETYPE_DICTIONARY = {
  [DeviceType.all]: '任何',
  [DeviceType.elecMeter]: '電錶',
  [DeviceType.unknown]: '未知',
};

export function deviceTypeTranslate(dt: DeviceType): string {
  return dt ? DEVICETYPE_DICTIONARY[dt] || '' : '';
}

export interface IDevice {
  uid: string;
  name: string;
  type: DeviceType;
  info: {
    space?: string[] | ISpace[];
    [key: string]: any;
  };
  deviceInfos?: IDeviceInfo[];
}

export interface IDeviceDoc extends IDevice, ITimestamp {
  id: string;
}
