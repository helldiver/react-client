import { getIntervalByDay } from '../date';

import { IRemoteData, ISpace, IRemoteSpaceData, IDeviceWithLogs } from '../../interface/Report';

const AC_BELONG_AIRCON = ['小型風機', '空調主機設備'];

export function sortBySpace(spaces: IRemoteSpaceData[], devices: IDeviceWithLogs[]) {
  // 建立空間所屬電表的資料
  const spaceWithDeviceArr: ISpace[] = [];
  for (let space of spaces) {
    if (space.id) {
      const spaceWithDevice: ISpace = {
        ...space,
        ownDevice: devices.filter(device => device.info.space && (device.info.space as string[]).includes(space.id)),
      };
      spaceWithDeviceArr.push(spaceWithDevice);
    }
  }
  return spaceWithDeviceArr;
}

interface CalculateState {
  key: string;
  rawValSum: number;
  adjValSum: number;
  avgSum: number;
  adjAvgSum: number;
  count: number;
}

export function getValSortBySpace(allData: IRemoteData, adjustDevices: IDeviceWithLogs[]): ISpace[] {
  if (
    !Object.keys(allData)
      .map(key => allData[key].length > 0)
      .every(Boolean)
  ) {
    return [];
  }
  const { space: spaceList, deviceInfo } = allData;
  const features = deviceInfo.find(info => info && info.key === 'feature');
  const featureEnum = [...((features && features.enums) || []), ...AC_BELONG_AIRCON];
  featureEnum.splice(featureEnum.findIndex(feat => feat === '空調'), 1);
  // 取得空間所屬電表資料
  const spacesWithOwnDevs = sortBySpace(spaceList, adjustDevices);
  const devsWithRefToSpace = adjustDevices.map(dev => ({
    ...dev,
    info: {
      ...dev.info,
      space:
        dev.info.space &&
        (dev.info.space as string[])
          .map(belongedDevId => spacesWithOwnDevs.find(spaceWithDevs => spaceWithDevs.id === belongedDevId) || undefined)
          .filter(Boolean),
    },
  }));
  const sortedData = spacesWithOwnDevs.map(space => {
    const ownDev = space.ownDevice
      .map(dev => devsWithRefToSpace.find(devWithRef => devWithRef.id === dev.id))
      .filter(Boolean) as IDeviceWithLogs[];
    return {
      ...space,
      ownDevice: ownDev,
      ...calcualteVal(featureEnum, ownDev),
    };
  });

  return sortedData;
}

function genCalculateState(key: string = '') {
  return { rawValSum: 0, adjValSum: 0, count: 0, avgSum: 0, adjAvgSum: 0, key };
}

interface calcualtedVal {
  eachFeatureVal: Array<number>;
  adjEachFeatureVal: Array<number>;
  total: number;
  adjTotal: number;
  avg: number | null;
  adjAvg: number | null;
}

function calcualteVal(groupByKeys: string[], devices: IDeviceWithLogs[]): calcualtedVal {
  if (!devices.length || !devices) {
    return {
      eachFeatureVal: [],
      adjEachFeatureVal: [],
      total: 0,
      adjTotal: 0,
      avg: null,
      adjAvg: null,
    };
  }
  const totalState: CalculateState = genCalculateState();
  const keyState: CalculateState[] = groupByKeys.map(genCalculateState);

  for (let i = 0; i < devices.length; i++) {
    const d = devices[i];

    const sharedSpaceCount = (d.info.space && d.info.space.length) || 1;
    // todo: 這段將電錶值依據info.feature分類，並且將空調中屬於空調主機設備及小型風機者分離
    // AC_BELONG_AIRCON[0] 為 小型風機
    // AC_BELONG_AIRCON[1] 為 空調主機設備
    const key = d.info.feature === '空調' ? (!!d.info.ACSysType ? AC_BELONG_AIRCON[1] : AC_BELONG_AIRCON[0]) : d.info.feature;
    if (key === AC_BELONG_AIRCON[1]) continue;

    // 加總平均、小計及各feature的總值
    // const dayInterval = getIntervalByDay(d.firstDay, d.lastDay);
    const rawVal = (d.lastVal - d.firstVal) / sharedSpaceCount;
    const adjVal = (d.adjustDiffVal || 0) / sharedSpaceCount;
    const avgVal = (d.avg || 0) / sharedSpaceCount;
    const adjAvgVal = (d.adjAvg || 0) / sharedSpaceCount;
    totalState.rawValSum += rawVal;
    totalState.adjValSum += adjVal >= 0 ? adjVal : 0;
    totalState.avgSum += avgVal;
    totalState.adjAvgSum += adjAvgVal >= 0 ? adjAvgVal : 0;
    totalState.count += 1;

    const stateIndex = keyState.findIndex(s => s.key === key);
    if (stateIndex !== -1) {
      keyState[stateIndex].rawValSum += rawVal;
      keyState[stateIndex].adjValSum += adjVal >= 0 ? adjVal : 0;
      keyState[stateIndex].count += 1;
    }
  }

  return {
    eachFeatureVal: keyState.map(s => s.rawValSum),
    adjEachFeatureVal: keyState.map(s => s.adjValSum),
    total: totalState.rawValSum,
    adjTotal: totalState.adjValSum,
    avg: totalState.avgSum,
    adjAvg: totalState.adjAvgSum,
  };
}
