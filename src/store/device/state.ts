import { IDeviceDoc } from '../../interface/Device';
import { IPagination, initPagi } from '../pagination';

export interface IDeviceState {
  pagination: IPagination<IDeviceDoc>;
}

export const appInitState = {
  pagination: initPagi(),
};
