import { IMemberDoc } from '../../interface/Member';
import { IPagination, initPagi } from '../pagination';

export interface IMemberState {
  pagination: IPagination<IMemberDoc>;
}

export const appInitState = {
  pagination: initPagi(),
};
