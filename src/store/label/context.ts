import { createContext, useContext } from 'react';
import { ILabelState } from './state';
import { IAction } from '../types';

export const LabelCtx = createContext(null);

export default function useLabelCtx() {
  return useContext<[ILabelState, React.Dispatch<IAction>]>(LabelCtx as any);
}
