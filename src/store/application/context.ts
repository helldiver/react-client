import { createContext, useContext } from 'react';
import { IAppState } from './state';
import { IAction } from '../types';
import { appActionTypes } from './actions';
import { ToastType } from '../../ui/Toast';

export const AppCtx = createContext(null);

export const TOAST_NOTIFI_TIMEOUT = 1500;

export function useToast() {
  const [, updateApp] = useAppCtx();
  return (message: string, type: ToastType = ToastType.info, autoHideDuration?: number) => {
    updateApp({
      type: appActionTypes.pushToast,
      payload: {
        open: true,
        type,
        message,
        autoHideDuration: autoHideDuration || null,
      },
    });
  };
}

export default function useAppCtx() {
  return useContext<[IAppState, React.Dispatch<IAction>]>(AppCtx as any);
}
