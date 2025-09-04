import { createContext, useContext } from 'react';
import { ILabelInfoState } from './state';
import { IAction } from '../types';

export const LabelInfoCtx = createContext(null);

export default function useLabelInfoCtx() {
  return useContext<[ILabelInfoState, React.Dispatch<IAction>]>(LabelInfoCtx as any);
}
