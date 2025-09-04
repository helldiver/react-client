import { ILabelDoc } from '../../interface/Label';
import { IPagination, initPagi } from '../pagination';

export interface ILabelState {
  pagination: IPagination<ILabelDoc>;
}

export const appInitState = {
  pagination: initPagi(),
};
