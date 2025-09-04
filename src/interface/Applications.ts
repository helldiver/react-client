import { Scope } from './Member';

export interface IUser {
  id: number;
  name: string;
  scopes: Scope[];
}

export interface IToast {
  id: string;
  open: boolean;
  message: string;
  autoHideDuration?: number;
}

export interface IMenuItem {
  text: string;
  target?: string;
  icon?: string;
  submenu: IMenuItem[];
}

export interface ICurrentPage {
  page: string;
}

export interface IQuery {
  name?: string;
  key?: string;
}
