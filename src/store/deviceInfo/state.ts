import { IDeviceInfoDoc } from '../../interface/DeviceInfo';
import { IPagination, initPagi } from '../pagination';

export interface IDeviceInfoState {
  pagination: IPagination<IDeviceInfoDoc>;
}

export const appInitState = {
  pagination: initPagi(),
};
