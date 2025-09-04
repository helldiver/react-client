import { createContext, useContext } from 'react';
import { IDeviceState } from './state';
import { IAction } from '../types';

export const DeviceCtx = createContext(null);

export default function useDeviceCtx() {
  return useContext<[IDeviceState, React.Dispatch<IAction>]>(DeviceCtx as any);
}
