import { getIntervalByDay } from '../date';
import { IHomePageSysData, IRemoteLog, IRemoteMainMeterData, IMainMeterData, IReportQuery } from '../../interface/Report';
import { DeviceType } from '../../interface/Device';

export function customMerge(obj1: any, obj2: any, mergelevel: number, curLevel = 0) {
  let mergedObj: any = {};
  const keyCollect = [...new Set([...Object.keys(obj1), ...Object.keys(obj2)])];
  keyCollect.forEach(key => {
    if (
      curLevel >= mergelevel ||
      typeof obj1[key] !== 'object' ||
      Array.isArray(obj1[key]) ||
      typeof obj2[key] !== 'object' ||
      Array.isArray(obj2[key])
    ) {
      mergedObj = {
        ...mergedObj,
        [key]: obj2[key] || obj1[key],
      };
    } else {
      mergedObj[key] = customMerge(obj1[key], obj2[key], mergelevel, curLevel + 1);
    }
  });
  return mergedObj;
}

interface IChartData {
  [key: string]: any[];
}

export function ltlFanTransfrom(rawData: IRemoteLog[]): IRemoteLog[] {
  const VCB4Arr = rawData.filter(data => data.tagNo === 'VCB4_KWH');
  const AIRCONArr = rawData.filter(data => data.tagNo === 'AIRCON_SYS');
  const ltlFanArr = VCB4Arr.map(VCBDev => {
    const target = AIRCONArr.find(target => target.time === VCBDev.time);
    return {
      tagNo: 'LITTLE_FAN',
      time: VCBDev.time,
      diff: VCBDev.diff - ((target && target.diff) || 0),
    };
  });
  return [...rawData, ...ltlFanArr];
}

export function FanAndAirConTransfrom(rawData: IRemoteMainMeterData, query: IReportQuery): IMainMeterData[] {
  const VCB4 = rawData.logs.find(data => data.tagNo === 'VCB4_KWH');
  if (!VCB4) return rawData.logs;
  const airconArr = rawData.AIRCON_SYS;
  const ariconDif = airconArr.reduce((acc, cur) => (acc += cur.diff), 0);
  const dayInterval = getIntervalByDay(query.from, query.to);
  const mainMeterData = rawData.logs.map(data => ({
    ...data,
    avg: data.diff / dayInterval,
  }));
  const ltlFanInfo = {
    tagNo: 'LITTLE_FAN',
    time: VCB4 && VCB4.time,
    diff: VCB4.diff - (ariconDif || 0),
    avg: (VCB4.diff - (ariconDif || 0)) / dayInterval,
  };
  const airconInfo = {
    tagNo: 'AIRCON_SYS',
    time: airconArr[0].time,
    diff: ariconDif,
    avg: ariconDif / dayInterval,
  };
  return [...mainMeterData.filter(dev => dev.tagNo !== 'VCB4_KWH'), ltlFanInfo, airconInfo];
}

export function acTransfrom(acData: IMainMeterData[], query: IReportQuery): IMainMeterData[] {
  const dayInterval = getIntervalByDay(query.from, query.to);
  const acMeterData = acData.map(data => ({
    ...data,
    avg: data.diff / dayInterval,
  }));

  return acMeterData;
}

export function dataToPanel(rawData: IRemoteLog[]): IHomePageSysData[] {
  const sysKey = [...new Set(rawData.map(dev => dev.tagNo))];
  return sysKey.map(key => {
    const sysDevs = rawData.filter(el => el.tagNo === key);
    return {
      tagNo: key,
      diff: sysDevs.reduce((acc, cur) => (acc += cur.diff), 0),
    };
  });
}
export function dataToChart(rawData: IRemoteLog[]): IChartData {
  let dataMap: any = {};
  rawData.forEach(dev => {
    const { time, diff } = dev;
    dataMap[dev.tagNo] = dataMap[dev.tagNo] ? [...dataMap[dev.tagNo], [new Date(time), diff]] : [[new Date(time), diff]];
  });
  return dataMap;
}
export function renderDataVal(data: any) {
  switch (typeof data) {
    case 'number':
      if (data === 0) {
        return 0;
      }
      return data.toFixed(2);
    case 'object':
    case 'string':
      if (!data) {
        return '-';
      }
      return data;
  }
}
