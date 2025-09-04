import { useReducer } from 'react';
import { combineReducer } from '../comm';
import { appActionTypes } from './actions';
import { IUser, IMenuItem, IToast, ICurrentPage } from '../../interface/Applications';
import { IGeneralError, IAction } from '../types';
import { IAppState, appInitState } from './state';

const AppReducers = combineReducer({
  [appActionTypes.toggleMenu]: handleToggleMenu,
  [appActionTypes.listMenuSuccess]: handleListMenuSuccess,
  [appActionTypes.listMenuFail]: handleListMenuFail,
  [appActionTypes.listMenu]: handlelistMenu,
  [appActionTypes.pushToast]: handlePushToast,
  [appActionTypes.popToast]: handlePopToast,
  [appActionTypes.login]: handleLogin,
  [appActionTypes.loginSuccess]: handleLoginSuccess,
  [appActionTypes.loginFail]: handleLoginFail,
  [appActionTypes.logout]: handleLogout,
});

function handleToggleMenu(state: IAppState, { payload }: IAction<ICurrentPage>) {
  const newState = { ...state };

  newState.menu.status = state.menu.status === 'on' ? 'off' : 'on';

  return newState;
}

function handleLoginFail(state: IAppState, { payload }: IAction<IUser>) {
  return {
    ...state,
    user: null,
  };
}

function handleLoginSuccess(state: IAppState, { payload }: IAction<IUser>) {
  return {
    ...state,
    user: payload as IUser,
  };
}

function handleLogin(state: IAppState) {
  return { ...state };
}

function handleLogout(state: IAppState) {
  return {
    ...state,
    user: null,
  };
}

function handleListMenuSuccess(state: IAppState, { payload }: IAction<IMenuItem[]>) {
  const newState = { ...state };

  newState.menu.items = {
    payload: payload as IMenuItem[],
    isLoading: false,
    error: null,
  };

  return newState;
}

function handleListMenuFail(state: IAppState, { payload }: IAction<IGeneralError>) {
  const newState = { ...state };

  newState.menu.items = {
    isLoading: false,
    error: payload as IGeneralError,
    payload: [],
  };

  return newState;
}

function handlelistMenu(state: IAppState) {
  const newState = { ...state };

  newState.menu.items.isLoading = true;

  return newState;
}

function handlePushToast(state: IAppState, { payload }: IAction<IToast>) {
  const newState = { ...state };
  if (payload) {
    const randomId = `${Date.now()}${Math.round(Math.random() * 1000)}`;

    // TODO: make a toast stach.
    newState.toast = [
      {
        id: randomId,
        ...payload,
      },
    ];
  }
  return newState;
}

function handlePopToast(state: IAppState, { payload }: IAction<{ toastId: string }>) {
  const newState = { ...state };
  if (payload) {
    const { toastId } = payload;
    newState.toast = newState.toast.map(t => {
      if (t.id === toastId) {
        t.open = false;
      }
      return t;
    });
  }
  return newState;
}

export function useAppReducer() {
  return useReducer(AppReducers, appInitState);
}
