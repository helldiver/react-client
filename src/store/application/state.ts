import { IRemoteData } from '../types';
import { initRemoteData } from '../comm';
import { IUser, IMenuItem, IToast } from '../../interface/Applications';

export interface IAppState {
  user: IUser;
  toast: IToast[];
  menu: {
    status: 'on' | 'off';
    items: IRemoteData<IMenuItem[]>;
    currentPage: string;
  };
}

export const appInitState = {
  user: null,
  menu: {
    status: 'off',
    items: initRemoteData([]),
  },
  toast: [],
};
