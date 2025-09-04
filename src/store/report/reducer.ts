import { useReducer } from 'react';
import { combineReducer } from '../comm';
import { ReportActionTypes } from './actions';
import { IReportState, appInitState } from './state';
import createPaginationReducer from '../createPaginationReducer';

const ReportReducers = combineReducer({
  ...createPaginationReducer<IReportState>({
    list: ReportActionTypes.listReport,
    listSuccess: ReportActionTypes.listSuccessReport,
    listFail: ReportActionTypes.listFailReport,
    update: ReportActionTypes.updateReport,
    remove: ReportActionTypes.removeReport,
  }),
});

export function useReportReducer() {
  return useReducer(ReportReducers, appInitState);
}
