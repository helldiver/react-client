import { DeviceType } from './Device';
import { ITimestamp, ValidatorName } from './comm';

export enum InfoType {
  boolean,
  number,
  string,
  stringArr,
  deviceId,
  deviceIdArr,
  spaceId,
  spaceIdArr,
  date,
}

export const InfoTypeList = [
  InfoType.boolean,
  InfoType.number,
  InfoType.string,
  InfoType.stringArr,
  InfoType.deviceId,
  InfoType.deviceIdArr,
  InfoType.spaceId,
  InfoType.spaceIdArr,
  InfoType.date,
];

const INFOTYPE_DICTIONARY = {
  [InfoType.boolean]: '布林值',
  [InfoType.number]: '數值',
  [InfoType.string]: '文字',
  [InfoType.stringArr]: '多筆文字',
  [InfoType.deviceId]: '裝置',
  [InfoType.deviceIdArr]: '多筆裝置',
  [InfoType.spaceId]: '空間',
  [InfoType.spaceIdArr]: '多筆空間',
  [InfoType.date]: '日期',
};

export function infoTypeTranslate(infoType: InfoType = 999): string {
  return INFOTYPE_DICTIONARY[infoType] || '';
}

export interface IDeviceInfo {
  key: string;
  name: string;
  type: InfoType;
  index: number;
  isRequired: boolean;
  visibleOnTable: boolean;
  default?: string;
  enums?: string[];
  deviceType: DeviceType | 'ALL';
  validators: ValidatorName[];
}

export interface IDeviceInfoDoc extends IDeviceInfo, ITimestamp {
  id: string;
}
