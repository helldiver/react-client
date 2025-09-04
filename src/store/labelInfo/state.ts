import { ILabelInfoDoc } from '../../interface/LabelInfo';
import { IPagination, initPagi } from '../pagination';

export interface ILabelInfoState {
  pagination: IPagination<ILabelInfoDoc>;
}

export const appInitState = {
  pagination: initPagi(),
};
