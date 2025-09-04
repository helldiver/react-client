import qs from 'querystring';
import keymirror from '../../utils/keymirror';
import useDeviceInfoCtx from './context';
import { cmsApi, trimStr } from '../../utils/req';
import { IDeviceInfo, IDeviceInfoDoc } from '../../interface/DeviceInfo';
import { DeviceType } from '../../interface/Device';
import { AxiosResponse } from 'axios';
import { IErrRes } from '../../utils/resError';

export enum deviceInfoActionKeys {
  listDeviceInfo,
  listSuccessDeviceInfo,
  listFailDeviceInfo,
  updateDeviceInfo,
  removeDeviceInfo,
}

export const deviceInfoActionTypes = keymirror('deviceInfo', deviceInfoActionKeys);

export interface IDeviceInfoListQuery {
  deleted?: boolean;
  visibleOnTable?: boolean;
  deviceType?: DeviceType;
  key?: string;
  name?: string;
}

function fmtListQuery(q: IDeviceInfoListQuery = {}): IDeviceInfoListQuery {
  const query: IDeviceInfoListQuery = {
    deleted: q.deleted || false,
    deviceType: q.deviceType,
    key: trimStr(q.key),
    name: trimStr(q.name),
  };
  if (typeof q.visibleOnTable === 'boolean') {
    query.visibleOnTable = q.visibleOnTable;
  }

  return query;
}

export function genDeviceInfoPageKey(q: IDeviceInfoListQuery = {}) {
  return `PageKey_${JSON.stringify(fmtListQuery(q))}`;
}

export async function fetchDeviceInfos([, updateDeviceInfo]: ReturnType<typeof useDeviceInfoCtx>, q: IDeviceInfoListQuery = {}) {
  const query = fmtListQuery(q);
  const pageKey = genDeviceInfoPageKey(q);

  try {
    updateDeviceInfo({ type: deviceInfoActionTypes.listDeviceInfo, payload: { pageKey } });

    const res = await cmsApi().get(`/deviceInfos?${qs.stringify(query)}`);
    updateDeviceInfo({ type: deviceInfoActionTypes.listSuccessDeviceInfo, payload: { pageKey, data: res.data } });

    return res as AxiosResponse<IDeviceInfoDoc[]>;
  } catch (err) {
    updateDeviceInfo({ type: deviceInfoActionTypes.listFailDeviceInfo, payload: { pageKey, err } });
    console.error('fetchDeviceInfos fail', err);
    return err.response as AxiosResponse<IErrRes>;
  }
}

export async function fetchOneDeviceInfo([, updateDeviceInfo]: ReturnType<typeof useDeviceInfoCtx>, id: string) {
  try {
    const res = await cmsApi().get(`/deviceInfos/${id}`);

    updateDeviceInfo({ type: deviceInfoActionTypes.updateDeviceInfo, payload: res.data });
    return res as AxiosResponse<IDeviceInfoDoc>;
  } catch (err) {
    console.error('fetchOneDeviceInfo fail', err);
    return err.response as AxiosResponse<IErrRes>;
  }
}

function fmtCreateDeviceInfoBody(p: IDeviceInfo) {
  const deviceInfo: any = {
    key: trimStr(p.key),
    type: p.type,
    index: p.index,
    name: trimStr(p.name),
    isRequired: Boolean(p.isRequired),
    visibleOnTable: Boolean(p.visibleOnTable),
    default: trimStr(p.default),
    deviceType: p.deviceType,
    validators: [],
  };

  if (Array.isArray(p.enums) && p.enums.length > 0) {
    deviceInfo.enums = p.enums;
  }

  return deviceInfo;
}

export async function createDeviceInfo([, update]: ReturnType<typeof useDeviceInfoCtx>, deviceInfo: IDeviceInfo) {
  try {
    const res = await cmsApi().post(`/deviceInfos`, fmtCreateDeviceInfoBody(deviceInfo));
    update({ type: deviceInfoActionTypes.updateDeviceInfo, payload: res.data });
    return res as AxiosResponse<IDeviceInfoDoc>;
  } catch (err) {
    console.error('updateDeviceInfo fail', err);
    return err.response as AxiosResponse<IErrRes>;
  }
}

function fmtUpdateDeviceInfoBody(p: IDeviceInfo) {
  return {
    name: p.name,
    index: p.index,
    default: trimStr(p.default),
    isRequired: p.isRequired,
    visibleOnTable: p.visibleOnTable,
    validators: [],
  };
}

export async function updateDeviceInfo([, update]: ReturnType<typeof useDeviceInfoCtx>, deviceInfo: IDeviceInfoDoc) {
  try {
    const res = await cmsApi().put(`/deviceInfos/${deviceInfo.id}`, fmtUpdateDeviceInfoBody(deviceInfo));
    update({ type: deviceInfoActionTypes.updateDeviceInfo, payload: res.data });
    return res as AxiosResponse<IDeviceInfoDoc>;
  } catch (err) {
    console.error('updateDeviceInfo fail', err);
    return err.response as AxiosResponse<IErrRes>;
  }
}

export async function removeDeviceInfo([, update]: ReturnType<typeof useDeviceInfoCtx>, id: string) {
  try {
    const res = await cmsApi().delete(`/deviceInfos/${id}`);
    update({ type: deviceInfoActionTypes.removeDeviceInfo, payload: { id } });
    return res as AxiosResponse<''>;
  } catch (err) {
    console.error('removeDeviceInfo fail', err);
    return err.response as AxiosResponse<IErrRes>;
  }
}
