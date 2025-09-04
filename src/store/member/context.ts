import { createContext, useContext } from 'react';
import { IMemberState } from './state';
import { IAction } from '../types';

export const MemberCtx = createContext(null);

export default function useMemberCtx() {
  return useContext<[IMemberState, React.Dispatch<IAction>]>(MemberCtx as any);
}
