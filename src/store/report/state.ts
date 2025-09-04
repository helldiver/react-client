import { IReport } from '../../interface/Report';

export interface IReportState {
  reportData: IReport;
}

export const appInitState = {
  reportData: {},
};
