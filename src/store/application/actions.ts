import keymirror from '../../utils/keymirror';
import useAppCtx from './context';
import { cmsApi, trimStr } from '../../utils/req';
import { ILoginInfo, IMember } from '../../interface/Member';
import { AxiosResponse } from 'axios';
import { IErrRes } from '../../utils/resError';

export enum appActionKeys {
  toggleMenu,
  listMenu,
  listMenuSuccess,
  listMenuFail,
  pushToast,
  popToast,
  login,
  loginSuccess,
  loginFail,
  logout,
}

export const appActionTypes = keymirror('app', appActionKeys);

export function fetchMenuList(appCtx: ReturnType<typeof useAppCtx>) {
  (async () => {
    const [, updateApp] = appCtx;
    updateApp({ type: appActionTypes.listMenu });

    try {
      const res = await cmsApi().get(`/menus`);
      updateApp({ type: appActionTypes.listMenuSuccess, payload: res.data });
    } catch (error) {
      updateApp({ type: appActionTypes.listMenuFail });
    }
  })();
}

function fmtLoginBody(data: ILoginInfo): ILoginInfo {
  return {
    username: trimStr(data.username),
    password: trimStr(data.password),
  };
}

export function login(appCtx: ReturnType<typeof useAppCtx>, data: ILoginInfo) {
  return (async () => {
    const [, updateApp] = appCtx;
    updateApp({ type: appActionTypes.login });

    try {
      const res = await cmsApi().post(`/login`, fmtLoginBody(data));
      updateApp({ type: appActionTypes.loginSuccess, payload: res.data });
      return res;
    } catch (err) {
      updateApp({ type: appActionTypes.loginFail });
      return err.response;
    }
  })();
}

export function fetchMe(appCtx: ReturnType<typeof useAppCtx>) {
  return (async () => {
    const [, updateApp] = appCtx;
    try {
      const res = await cmsApi().get(`/me`);
      updateApp({ type: appActionTypes.loginSuccess, payload: res.data });
      return res as AxiosResponse<IMember>;
    } catch (err) {
      return err.response as AxiosResponse<IErrRes>;
    }
  })();
}

export function logout(appCtx: ReturnType<typeof useAppCtx>) {
  (async () => {
    const [, updateApp] = appCtx;
    updateApp({ type: appActionTypes.logout });
    try {
      await cmsApi().post(`/logout`);
    } catch (err) {
      console.error(err);
    }
  })();
}
