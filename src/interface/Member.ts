import { ITimestamp } from './comm';

export interface ILoginInfo {
  username: string;
  password: string;
}

export interface IMember {
  username: string;
  password: string;
  scopes: Scope[];
}

export interface IMemberDoc extends IMember, ITimestamp {
  id: string;
}

export type Scope =
  | 'menu'
  | 'member'
  | 'member:admin'
  | 'device'
  | 'device:admin'
  | 'deviceInfo'
  | 'deviceInfo:admin'
  | 'label'
  | 'label:admin'
  | 'labelInfo'
  | 'labelInfo:admin'
  | 'report';

export const DEFAULT_SCOPES: Scope[] = ['menu', 'device', 'device:admin', 'label', 'label:admin'];

export const DEFAULT_ADMIN_SCOPES: Scope[] = [
  'menu',
  'member',
  'member:admin',
  'device',
  'device:admin',
  'deviceInfo',
  'deviceInfo:admin',
  'label',
  'label:admin',
  'labelInfo',
  'labelInfo:admin',
  'report',
];

export const ALL_SCOPES: Scope[] = [
  'menu',
  'member',
  'member:admin',
  'device',
  'device:admin',
  'deviceInfo',
  'deviceInfo:admin',
  'label',
  'label:admin',
  'labelInfo',
  'labelInfo:admin',
  'report',
];

export interface MemberTypeInfo {
  text: string;
  key: string;
  defaultScopes: Scope[];
}

export const MemberTypeList: MemberTypeInfo[] = [
  { key: 'normal', text: '一般使用者', defaultScopes: DEFAULT_SCOPES },
  { key: 'admin', text: '管理員', defaultScopes: DEFAULT_ADMIN_SCOPES },
  { key: 'root', text: '系統管理員', defaultScopes: ALL_SCOPES },
];
