import qs from 'querystring';
import keymirror from '../../utils/keymirror';
import useMemberCtx from './context';
import { cmsApi, trimStr } from '../../utils/req';
import { IMember, IMemberDoc } from '../../interface/Member';
import { AxiosResponse } from 'axios';
import { IErrRes } from '../../utils/resError';

export enum memberActionKeys {
  listMember,
  listSuccessMember,
  listFailMember,
  updateMember,
  removeMember,
}

export const memberActionTypes = keymirror('member', memberActionKeys);

export interface IMemberListQuery {
  username?: string;
  deleted?: boolean;
}

function fmtListQuery(q: IMemberListQuery = {}): IMemberListQuery {
  const query: IMemberListQuery = {
    username: trimStr(q.username),
    deleted: q.deleted || false,
  };
  return query;
}

export function genMemberPageKey(q: IMemberListQuery = {}) {
  return `PageKey_${JSON.stringify(fmtListQuery(q))}`;
}

export async function fetchMembers([, updateMember]: ReturnType<typeof useMemberCtx>, q: IMemberListQuery = {}) {
  const query = fmtListQuery(q);
  const pageKey = genMemberPageKey(q);

  try {
    updateMember({ type: memberActionTypes.listMember, payload: { pageKey } });

    const res = await cmsApi().get(`/members?${qs.stringify(query)}`);
    updateMember({ type: memberActionTypes.listSuccessMember, payload: { pageKey, data: res.data } });

    return res as AxiosResponse<IMemberDoc[]>;
  } catch (err) {
    updateMember({ type: memberActionTypes.listFailMember, payload: { pageKey, err } });
    console.error('fetchMembers fail', err);
    throw err.response as AxiosResponse<IErrRes>;
  }
}

export async function fetchOneMember([, updateMember]: ReturnType<typeof useMemberCtx>, id: string) {
  try {
    const res = await cmsApi().get(`/members/${id}`);
    updateMember({
      type: memberActionTypes.updateMember,
      payload: res.data,
    });
    return res as AxiosResponse<IMemberDoc>;
  } catch (err) {
    console.error('fetchOneMember fail', err);
    throw err.response as AxiosResponse<IErrRes>;
  }
}

function fmtCreateMemberBody(p: IMember) {
  const member: any = {
    username: trimStr(p.username),
    password: trimStr(p.password),
  };
  return member;
}

export async function createMember([, update]: ReturnType<typeof useMemberCtx>, member: IMember) {
  try {
    const res = await cmsApi().post(`/members`, fmtCreateMemberBody(member));
    update({ type: memberActionTypes.updateMember, payload: res.data });
    return res as AxiosResponse<IMemberDoc>;
  } catch (err) {
    console.error('updateMember fail', err);
    return err.response as AxiosResponse<IErrRes>;
  }
}

function fmtUpdateMemberBody(p: IMember) {
  return {
    username: p.username,
    password: trimStr(p.password),
    scopes: Array.isArray(p.scopes) ? p.scopes : [],
  };
}

export async function updateMember([, update]: ReturnType<typeof useMemberCtx>, member: IMemberDoc) {
  try {
    const res = await cmsApi().put(`/members/${member.id}`, fmtUpdateMemberBody(member));
    update({ type: memberActionTypes.updateMember, payload: res.data });
    return res as AxiosResponse<IMemberDoc>;
  } catch (err) {
    console.error('updateMember fail', err);
    return err.response as AxiosResponse<IErrRes>;
  }
}

export async function removeMember([, update]: ReturnType<typeof useMemberCtx>, id: string) {
  try {
    const res = await cmsApi().delete(`/members/${id}`);
    update({ type: memberActionTypes.removeMember, payload: { id } });
    return res as AxiosResponse<''>;
  } catch (err) {
    console.error('removeMember fail', err);
    return err.response as AxiosResponse<IErrRes>;
  }
}
