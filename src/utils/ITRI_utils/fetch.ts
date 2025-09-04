import qs from 'querystring';
import { AxiosResponse } from 'axios';
import { cmsApi, nodeRedApi } from '../req';

import {
  IRemoteData,
  ISystemRawData,
  IRemoteHomePageData,
  IRemoteMainMeterData,
  IRemoteMainMeterCsvData,
  IRemoteMeterCsvData,
} from '../../interface/Report';

// const testData = require('../../testData/testData.json')
export async function fetchReport(startTime: number, endTime: number) {
  const queryObj = { from: fmtNodeRedReportQuery(startTime), to: fmtNodeRedReportQuery(endTime) };
  try {
    // TODO: roll back to cmsApi when nodeRed merge into cms
    const res = await nodeRedApi().get(`reports/dev/1?${qs.stringify(queryObj)}`);
    return res as AxiosResponse<IRemoteData>;
    // return testData;
  } catch (err) {
    console.error('fetchReport fail', err);
    throw err;
  }
}

export async function fetchMeterPageReportCsv(startTime: number, endTime: number) {
  // const query = fmtListQuery(q);
  const queryObj = { from: fmtNodeRedReportQuery(startTime), to: fmtNodeRedReportQuery(endTime) };
  try {
    const res = await nodeRedApi().get(`reports/dev/2?${qs.stringify(queryObj)}`);
    return res as AxiosResponse<IRemoteMeterCsvData>;
    // return testData;
  } catch (err) {
    console.error('fetchReport fail', err);
    throw err;
  }
}

export async function fetchMainMeterPageReport(startTime: number, endTime: number) {
  const queryObj = { from: fmtNodeRedReportQuery(startTime), to: fmtNodeRedReportQuery(endTime) };
  try {
    // TODO: roll back to cmsApi when nodeRed merge into cms
    const res = await nodeRedApi().get(`reports/admin/mainMeterReport/1?${qs.stringify(queryObj)}`);
    return res as AxiosResponse<IRemoteMainMeterData>;
    // return testData;
  } catch (err) {
    console.error('fetchReport fail', err);
    throw err;
  }
}

export async function fetchMainMeterPageReportCsv(startTime: number, endTime: number) {
  // const query = fmtListQuery(q);
  const queryObj = { from: fmtNodeRedReportQuery(startTime), to: fmtNodeRedReportQuery(endTime) };
  try {
    const res = await nodeRedApi().get(`reports/admin/mainMeterReport/2?${qs.stringify(queryObj)}`);
    return res as AxiosResponse<IRemoteMainMeterCsvData>;
    // return testData;
  } catch (err) {
    console.error('fetchReport fail', err);
    throw err;
  }
}

export async function fetchHomePageReport(startTime: number, endTime: number) {
  const queryObj = { from: fmtNodeRedReportQuery(startTime), to: fmtNodeRedReportQuery(endTime) };
  try {
    // TODO: roll back to cmsApi when nodeRed merge into cms
    const res = await nodeRedApi().get(`reports/admin/1?${qs.stringify(queryObj)}`);
    return res as AxiosResponse<IRemoteHomePageData>;
    // return testData;
  } catch (err) {
    console.error('fetchReport fail', err);
    throw err;
  }
}

export async function fetchTimeReport(startTime: number, endTime: number, sInterval: string) {
  // const query = fmtListQuery(q);
  const queryObj = { from: startTime.toString().padEnd(13, '0'), to: endTime.toString().padEnd(13, '0'), sInterval };
  try {
    const res = await cmsApi().get(`reports/vcb?${qs.stringify(queryObj)}`);
    return res as AxiosResponse<ISystemRawData>;
    // return testData;
  } catch (err) {
    console.error('fetchReport fail', err);
    throw err;
  }
}

export function fmtNodeRedReportQuery(rawVal: any) {
  if (typeof rawVal === 'string') {
    return rawVal.padEnd(19, '0');
  } else {
    return rawVal.toString().padEnd(19, '0');
  }
}
