import qs from 'querystring';
import keymirror from '../../utils/keymirror';
import useLabelInfoCtx from './context';
import { cmsApi, trimStr } from '../../utils/req';
import { ILabelInfo, ILabelInfoDoc } from '../../interface/LabelInfo';
import { LabelType } from '../../interface/Label';
import { AxiosResponse } from 'axios';
import { IErrRes } from '../../utils/resError';

export enum labelInfoActionKeys {
  listLabelInfo,
  listSuccessLabelInfo,
  listFailLabelInfo,
  updateLabelInfo,
  removeLabelInfo,
}

export const labelInfoActionTypes = keymirror('labelInfo', labelInfoActionKeys);

export interface ILabelInfoListQuery {
  deleted?: boolean;
  labelType?: LabelType;
}

function fmtListQuery(q: ILabelInfoListQuery = {}): ILabelInfoListQuery {
  const query: ILabelInfoListQuery = {
    deleted: q.deleted || false,
    labelType: q.labelType,
  };
  return query;
}

export function genLabelInfoPageKey(q: ILabelInfoListQuery = {}) {
  return `PageKey_${JSON.stringify(fmtListQuery(q))}`;
}

export async function fetchLabelInfos([, updateLabelInfo]: ReturnType<typeof useLabelInfoCtx>, q: ILabelInfoListQuery = {}) {
  const query = fmtListQuery(q);
  const pageKey = genLabelInfoPageKey(q);

  try {
    updateLabelInfo({ type: labelInfoActionTypes.listLabelInfo, payload: { pageKey } });

    const res = await cmsApi().get(`/labelInfos?${qs.stringify(query)}`);
    updateLabelInfo({ type: labelInfoActionTypes.listSuccessLabelInfo, payload: { pageKey, data: res.data } });

    return res as AxiosResponse<ILabelInfoDoc[]>;
  } catch (err) {
    updateLabelInfo({ type: labelInfoActionTypes.listFailLabelInfo, payload: { pageKey, err } });
    console.error('fetchLabelInfos fail', err);
    return err.response as AxiosResponse<IErrRes>;
  }
}

export async function fetchOneLabelInfo([, updateLabelInfo]: ReturnType<typeof useLabelInfoCtx>, id: string) {
  try {
    const res = await cmsApi().get(`/labelInfos/${id}`);
    updateLabelInfo({ type: labelInfoActionTypes.updateLabelInfo, payload: res.data });
    return res as AxiosResponse<ILabelInfoDoc>;
  } catch (err) {
    console.error('fetchOneLabelInfo fail', err);
    return err.response as AxiosResponse<IErrRes>;
  }
}

function fmtCreateLabelInfoBody(p: ILabelInfo) {
  const labelInfo: any = {
    key: trimStr(p.key),
    type: p.type,
    name: trimStr(p.name),
    isRequired: Boolean(p.isRequired),
    labelType: p.labelType,
  };

  if (Array.isArray(p.enums) && p.enums.length > 0) {
    labelInfo.enums = p.enums;
  }

  return labelInfo;
}

export async function createLabelInfo([, update]: ReturnType<typeof useLabelInfoCtx>, labelInfo: ILabelInfo) {
  try {
    const res = await cmsApi().post(`/labelInfos`, fmtCreateLabelInfoBody(labelInfo));
    update({ type: labelInfoActionTypes.updateLabelInfo, payload: res.data });
    return res as AxiosResponse<ILabelInfoDoc>;
  } catch (err) {
    console.error('updateLabelInfo fail', err);
    return err.response as AxiosResponse<IErrRes>;
  }
}

function fmtUpdateLabelInfoBody(p: ILabelInfo) {
  return {
    name: p.name,
    isRequired: p.isRequired,
    validators: [],
  };
}

export async function updateLabelInfo([, update]: ReturnType<typeof useLabelInfoCtx>, labelInfo: ILabelInfoDoc) {
  try {
    const res = await cmsApi().put(`/labelInfos/${labelInfo.id}`, fmtUpdateLabelInfoBody(labelInfo));
    update({ type: labelInfoActionTypes.updateLabelInfo, payload: res.data });
    return res as AxiosResponse<ILabelInfoDoc>;
  } catch (err) {
    console.error('updateLabelInfo fail', err);
    return err.response as AxiosResponse<IErrRes>;
  }
}

export async function removeLabelInfo([, update]: ReturnType<typeof useLabelInfoCtx>, id: string) {
  try {
    const res = await cmsApi().delete(`/labelInfos/${id}`);
    update({ type: labelInfoActionTypes.removeLabelInfo, payload: { id } });
    return res as AxiosResponse<''>;
  } catch (err) {
    console.error('removeLabelInfo fail', err);
    return err.response as AxiosResponse<IErrRes>;
  }
}
