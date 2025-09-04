import { createContext, useContext } from 'react';
import { IDeviceInfoState } from './state';
import { IAction } from '../types';

export const DeviceInfoCtx = createContext(null);

export default function useDeviceInfoCtx() {
  return useContext<[IDeviceInfoState, React.Dispatch<IAction>]>(DeviceInfoCtx as any);
}
