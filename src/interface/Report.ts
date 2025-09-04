import { IDeviceDoc } from './Device';
import { IDeviceInfoDoc } from './DeviceInfo';
import { ILabelDoc } from './Label';

export interface ILog {
  tagNo: string;
  firstDay: string;
  lastDay: string;
  firstVal: number;
  lastVal: number;
  error?: string;
}

export interface IRemoteData {
  space: IRemoteSpaceData[];
  logs: ILog[];
  device: IDeviceDoc[];
  deviceInfo: IDeviceInfoDoc[];
  [key: string]: string | Array<any>;
}

export interface IRemoteLog {
  tagNo: string;
  time: string;
  diff: number;
}

// mainMeter
export interface IMainMeterData {
  tagNo: string;
  time: string;
  diff: number;
  avg: number;
}

export interface IRemoteMainMeterCsvLog extends IRemoteLog {
  ACEquipType: string;
}

export interface IRemoteMainMeterData {
  logs: IMainMeterData[];
  AIRCON_SYS: IMainMeterData[];
}

export interface IRemoteMainMeterCsvData {
  logs: IRemoteMainMeterCsvLog[][];
}

// homePage
export interface IRemoteHomePageData {
  logs: IRemoteLog[];
}
export interface IHomePageSysData {
  tagNo: string;
  diff: number;
}

// Meter
export interface IRemoteMeterCsvLog extends IRemoteLog {
  feature: string;
  ACSysType: string;
  ACEquipType: string;
  ACEquipName: string;
}

export interface IRemoteMeterCsvData {
  logs: IRemoteMeterCsvLog[];
}

export interface IRemoteSpaceData extends ILabelDoc {
  info: ISpaceInfo;
}

export interface IDeviceWithLogs extends ILog, IDeviceDoc {
  diffVal?: number;
  adjustVal?: number;
  adjustDiffVal?: number;
  avg?: number;
  adjAvg?: number;
}

export interface IMetReport {
  header: {
    tagNo: string;
    deviceType: string;
    space: string;
    firstVal: string;
    lastVal: string;
    diffVal: string;
    adjustVal: string;
    adjustDiffVal: string;
    errorMsg: string;
  };
  rows: IDeviceWithLogs[];
}

export interface ISpaceInfo {
  spaceUid: string;
  spaceName: string;
  spaceType: string;
  spaceBelong: string;
  floor: string;
  spaceSize: string;
}

export interface IOwnDevice {
  shareSpace: ISpace[];
  id: string;
  uid: string;
  feature: string;
}

export interface ISpace {
  id: string;
  info: ISpaceInfo;
  eachFeatureVal?: Array<number>;
  adjEachFeatureVal?: Array<number>;
  total?: number;
  avg?: number | null;
  adjTotal?: number;
  adjAvg?: number | null;
  ownDevice: IDeviceWithLogs[];
}

export interface ISystemRawLogs {
  time: string;
  diff: number;
  tagNo: string;
}

export interface ISystemRawData {
  logs: ISystemRawLogs[][];
}

export interface ISystemReport {
  時間: string;
  用電量: string;
  電錶系統: string;
}

export interface IReportQuery {
  from: Date;
  to: Date;
}

export interface IReportQueryString {
  from: number;
  to: number;
}
