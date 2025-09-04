import { map, merge, find, findIndex } from 'lodash';

import { getIntervalByDay } from '../date';

import { IRemoteData, IDeviceWithLogs, ILog, IReportQuery } from '../../interface/Report';

export function getHierarchyMetVal(rawData: IRemoteData, query: IReportQuery): IDeviceWithLogs[] {
  if (!rawData || (rawData.device && !rawData.device.length)) return [];

  // 取出啟用的裝置
  const activeDeviceList = rawData.device.filter(i => i.info.offStatus !== true);

  // 合併裝置與logs
  const mergedDeviceColct: IDeviceWithLogs[] = map(activeDeviceList, function(dev) {
    let targetLog = find(rawData.logs, { tagNo: dev.info.tagNo || dev.uid }) as ILog;
    if (!targetLog) {
      targetLog = {
        error: 'device not found',
        tagNo: '',
        firstDay: '',
        lastDay: '',
        firstVal: 0,
        lastVal: 0,
      };
    }
    return merge(dev, targetLog);
  });

  // 計算分攤值
  const calcMeterResult = calcCsp(mergedDeviceColct.filter(dev => !dev.error));

  const dayInterval = getIntervalByDay(query.from, query.to);
  const calcMeterWithAvg = calcMeterResult.map(meter => ({
    ...meter,
    avg: (meter.diffVal || 0) / dayInterval,
    adjAvg: (meter.adjustDiffVal || 0) / dayInterval,
  }));
  return calcMeterWithAvg;
}

function calcCsp(mergedDeviceColct: IDeviceWithLogs[]): IDeviceWithLogs[] {
  // 統計有錯誤的資料
  let NaNcounter = [];

  for (let i = 0; i < mergedDeviceColct.length; i++) {
    const diff = mergedDeviceColct[i].lastVal - mergedDeviceColct[i].firstVal;
    if (isNaN(diff)) {
      NaNcounter.push(mergedDeviceColct[i].uid);
    }
  }
  NaNcounter.length > 0 ? console.log('電錶用電異常列表', NaNcounter) : null;

  const rootDev = mergedDeviceColct.find(dev => dev.info.feature === '系統總錶');
  if (!rootDev) return [];
  const rootId = rootDev.id;
  anaLevelAndCalc(mergedDeviceColct, rootId, rootId);
  return mergedDeviceColct;
}

interface IRawDiffValColct {
  uid: string;
  diffVal: number;
}

interface IAdjValColct {
  uid: string;
  adjustVal: number;
}

function anaLevelAndCalc(mergedDeviceColct: IDeviceWithLogs[], parentId: string, rootId?: string): void {
  // 初始化 root device
  if (parentId === rootId) {
    const rootIdx = mergedDeviceColct.findIndex(dev => dev.id === rootId);
    mergedDeviceColct[rootIdx] = {
      ...mergedDeviceColct[rootIdx],
      diffVal: mergedDeviceColct[rootIdx].lastVal - mergedDeviceColct[rootIdx].firstVal,
      adjustVal: 0,
      adjustDiffVal: mergedDeviceColct[rootIdx].lastVal - mergedDeviceColct[rootIdx].firstVal,
    };
  }

  // 取得 childs 資訊
  let curDev = mergedDeviceColct.find(device => device.id === parentId);
  let childs = mergedDeviceColct.filter(dev => dev.info.parentDevice === parentId);
  if (!childs.length || !curDev) return;

  const isLastSecondLevel = childs
    .map(child =>
      mergedDeviceColct.findIndex(grandChild => {
        return grandChild.info.parentDevice == child.id;
      }),
    )
    .every(child => child === -1);

  // 計算各別 child 的電表值
  const rawDiffValColct: IRawDiffValColct[] = [];
  for (let i = 0; i < childs.length; i++) {
    const diffVal = childs[i].lastVal - childs[i].firstVal;
    if (childs[i].info.parentDevice === parentId) {
      const obj = {
        uid: childs[i].uid,
        diffVal,
      };
      rawDiffValColct.push(obj);
    }
  }

  // 加總 child 電錶值，當 child meter 為負值時視為異常，並將其補償回 0，父層用電量由其他 child meter 電錶平攤
  let subTotal = 0;
  for (let i = 0; i < rawDiffValColct.length; i++) {
    subTotal += rawDiffValColct[i].diffVal >= 0 ? rawDiffValColct[i].diffVal : 0;
  }

  const total = curDev.adjustDiffVal || 0;

  const validChilds = rawDiffValColct.filter(child => child.diffVal > 0);
  // const calibrateVal = rawDiffValColct.reduce((acc, child) => (acc += child.diffVal < 0 ? Math.abs(child.diffVal) : 0), 0);

  // 計算補償值
  const adjValColct: IAdjValColct[] = [];
  rawDiffValColct.forEach(i => {
    let adjustVal = 0;

    if (validChilds.length === 0) {
      adjustVal = total / childs.length;
    } else {
      adjustVal = i.diffVal > 0 ? (total - subTotal) * (i.diffVal / subTotal) : 0;
    }
    const obj = {
      uid: i.uid,
      adjustVal,
      adjustDiffVal: adjustVal + (i.diffVal >= 0 ? i.diffVal : 0),
    };
    adjValColct.push(obj);
  });

  // merge 回原本的 collection 中
  childs.forEach((child, idx) => {
    // 取得電錶log時間區間 by day
    const childIdxInMerge = findIndex(mergedDeviceColct, child);
    mergedDeviceColct[childIdxInMerge] = {
      ...child,
      ...rawDiffValColct[idx],
      ...adjValColct[idx],
    };
  });

  // loop 直到 last second level
  isLastSecondLevel ? '' : childs.forEach(child => anaLevelAndCalc(mergedDeviceColct, child.id));
}
