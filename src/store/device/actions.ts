import qs from 'querystring';
import keymirror from '../../utils/keymirror';
import useDeviceCtx from './context';
import { cmsApi, trimStr } from '../../utils/req';
import { IDevice, IDeviceDoc } from '../../interface/Device';
import { AxiosResponse } from 'axios';
import { IErrRes } from '../../utils/resError';

export enum deviceActionKeys {
  listDevice,
  listSuccessDevice,
  listFailDevice,
  updateDevice,
  removeDevice,
}

export const deviceActionTypes = keymirror('device', deviceActionKeys);

interface IDeviceListQuery {
  deleted?: boolean;
}

function fmtListQuery(q: IDeviceListQuery = {}): IDeviceListQuery {
  return {
    deleted: q.deleted || false,
  };
}

export function genDevicePageKey(q: IDeviceListQuery = {}) {
  return `PageKey_${JSON.stringify(fmtListQuery(q))}`;
}

export async function fetchDevices([, updateDevice]: ReturnType<typeof useDeviceCtx>, q: IDeviceListQuery = {}) {
  const query = fmtListQuery(q);
  const pageKey = genDevicePageKey(q);

  try {
    updateDevice({ type: deviceActionTypes.listDevice, payload: { pageKey } });

    const res = await cmsApi().get(`/devices?${qs.stringify(fmtListQuery(query))}`);
    updateDevice({ type: deviceActionTypes.listSuccessDevice, payload: { pageKey, data: res.data } });
    return res as AxiosResponse<IDeviceDoc[]>;
  } catch (err) {
    updateDevice({ type: deviceActionTypes.listFailDevice, payload: { pageKey, err } });
    console.error('fetchDevices fail', err);
    return err.response as AxiosResponse<IErrRes>;
  }
}

export async function fetchOneDevice([, updateDevice]: ReturnType<typeof useDeviceCtx>, id: string) {
  try {
    const res = await cmsApi().get(`/devices/${id}`);
    updateDevice({ type: deviceActionTypes.updateDevice, payload: res.data });
    return res as AxiosResponse<IDeviceDoc>;
  } catch (err) {
    console.error('fetchOneDevice fail', err);
    return err.response as AxiosResponse<IErrRes>;
  }
}

function fmtCreateDeviceBody(d: IDevice) {
  return {
    uid: trimStr(d.uid),
    name: trimStr(d.name),
    type: d.type,
  };
}

export async function createDevice([, update]: ReturnType<typeof useDeviceCtx>, device: IDevice) {
  try {
    const res = await cmsApi().post(`/devices`, fmtCreateDeviceBody(device));
    update({ type: deviceActionTypes.updateDevice, payload: res.data });
    return res as AxiosResponse<IDeviceDoc>;
  } catch (err) {
    console.error('createDevice fail', err);
    return err.response as AxiosResponse<IErrRes>;
  }
}

function fmtUpdateDeviceBody(d: IDevice) {
  return {
    name: trimStr(d.name),
    info: d.info ? { ...d.info } : null,
  };
}

export async function updateDevice([, update]: ReturnType<typeof useDeviceCtx>, device: IDeviceDoc) {
  try {
    const res = await cmsApi().put(`/devices/${device.id}`, fmtUpdateDeviceBody(device));
    update({ type: deviceActionTypes.updateDevice, payload: res.data });
    return res as AxiosResponse<IDeviceDoc>;
  } catch (err) {
    console.error('updateDevice fail', err);
    return err.response as AxiosResponse<IErrRes>;
  }
}

export async function removeDevice([, update]: ReturnType<typeof useDeviceCtx>, id: string) {
  try {
    const res = await cmsApi().delete(`/devices/${id}`);
    update({ type: deviceActionTypes.removeDevice, payload: { id } });
    return res as AxiosResponse<''>;
  } catch (err) {
    console.error('removeDevice fail', err);
    return err.response as AxiosResponse<IErrRes>;
  }
}
