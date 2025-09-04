import { createContext, useContext } from 'react';
import { IReportState } from './state';
import { IAction } from '../types';

export const ReportCtx = createContext(null);

export default function useReportCtx() {
  return useContext<[IReportState, React.Dispatch<IAction>]>(ReportCtx as any);
}
