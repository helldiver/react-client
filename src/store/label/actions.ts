import qs from 'querystring';
import keymirror from '../../utils/keymirror';
import useLabelCtx from './context';
import { cmsApi } from '../../utils/req';
import { ILabel, LabelType, ILabelDoc } from '../../interface/Label';
import { AxiosResponse } from 'axios';
import { IErrRes } from '../../utils/resError';

export enum LabelActionKeys {
  listLabel,
  listSuccessLabel,
  listFailLabel,
  updateLabel,
  removeLabel,
}

export const labelActionTypes = keymirror('Label', LabelActionKeys);

export interface LabelListQuery {
  labelUid?: string;
  labelName?: string;
}

function fmtListQuery(q: LabelListQuery = {}): LabelListQuery {
  const query: LabelListQuery = {
    labelUid: q.labelUid,
    labelName: q.labelName,
  };
  return query;
}

export function genLabelPageKey(q: LabelListQuery = {}) {
  return `PageKey_${JSON.stringify(fmtListQuery(q))}`;
}

export async function fetchLabels([, updateLabel]: ReturnType<typeof useLabelCtx>, type: LabelType, q: LabelListQuery = {}) {
  const query = fmtListQuery(q);
  const pageKey = genLabelPageKey(q);

  try {
    updateLabel({
      type: labelActionTypes.listLabel,
      payload: { pageKey },
    });

    const res = await cmsApi().get(`/labels/${type}?${qs.stringify(query)}`);
    updateLabel({
      type: labelActionTypes.listSuccessLabel,
      payload: { pageKey, data: res.data },
    });
    return res as AxiosResponse<ILabelDoc[]>;
  } catch (err) {
    updateLabel({
      type: labelActionTypes.listFailLabel,
      payload: { pageKey, err },
    });
    console.error('fetchLabels fail', err);
    return err.response as AxiosResponse<IErrRes>;
  }
}

export async function fetchOneLabel([, updateLabel]: ReturnType<typeof useLabelCtx>, type: LabelType, id: string) {
  try {
    const res = await cmsApi().get(`/labels/${type}/${id}`);
    updateLabel({ type: labelActionTypes.updateLabel, payload: res.data });
    return res as AxiosResponse<ILabelDoc>;
  } catch (err) {
    console.error('fetchOneLabel fail', err);
    return err.response as AxiosResponse<IErrRes>;
  }
}

function fmtCreateLabelBody(p: ILabel) {
  return {
    info: p.info ? { ...p.info } : null,
  };
}

export async function createLabel([, update]: ReturnType<typeof useLabelCtx>, type: LabelType, Label: ILabel) {
  try {
    const res = await cmsApi().post(`/labels/${type}`, fmtCreateLabelBody(Label));
    update({ type: labelActionTypes.updateLabel, payload: res.data });
    return res as AxiosResponse<ILabelDoc>;
  } catch (err) {
    console.error('updateLabel fail', err);
    return err.response as AxiosResponse<IErrRes>;
  }
}

function fmtUpdateLabelBody(p: ILabel) {
  return {
    info: p.info ? { ...p.info } : null,
  };
}

export async function updateLabel([, update]: ReturnType<typeof useLabelCtx>, type: LabelType, label: ILabelDoc) {
  try {
    const res = await cmsApi().put(`/labels/${type}/${label.id}`, fmtUpdateLabelBody(label));
    update({ type: labelActionTypes.updateLabel, payload: res.data });
    return res as AxiosResponse<ILabelDoc>;
  } catch (err) {
    console.error('updateLabel fail', err);
    return err.response as AxiosResponse<IErrRes>;
  }
}

export async function removeLabel([, update]: ReturnType<typeof useLabelCtx>, type: LabelType, id: string) {
  try {
    const res = await cmsApi().delete(`/labels/${type}/${id}`);
    update({ type: labelActionTypes.removeLabel, payload: { id } });
    return res as AxiosResponse<''>;
  } catch (err) {
    console.error('removeLabel fail', err);
    return err.response as AxiosResponse<IErrRes>;
  }
}
