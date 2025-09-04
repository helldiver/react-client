import qs from 'querystring';
import keymirror from '../../utils/keymirror';
import useReportCtx from './context';
import { cmsApi } from '../../utils/req';
import { IReportQuery } from '../../interface/Report';

export enum ReportActionKeys {
  listReport,
  listSuccessReport,
  listFailReport,
  updateReport,
  removeReport,
}

export const ReportActionTypes = keymirror('report', ReportActionKeys);

export interface ReportListQuery {
  from?: string;
  to?: string;
}

function fmtListQuery(q: IReportQuery): ReportListQuery {
  const query: ReportListQuery = {
    from: q.from.setHours(0, 0, 0, 1),
    to: q.to.setHours(23, 59, 59, 59),
  };
  return query;
}

export function genReportPageKey(q: IReportQuery) {
  return `pageKey_${JSON.stringify(fmtListQuery(q))}`;
}

export async function fetchReport(q: IReportQuery): Promise<IReport> {
  const query = fmtListQuery(q);
  const pageKey = genReportPageKey(q);
  const [, updateReport] = useReportCtx();
  try {
    // updateReport({
    //   type: ReportActionTypes.listReport,
    //   payload: { pageKey },
    // });

    const res = await cmsApi().get(`reports/devices?${qs.stringify(query)}`);
    updateReport({
      type: ReportActionTypes.listSuccessReport,
      payload: { pageKey, data: res.data },
    });
    return res.data;
  } catch (err) {
    // updateReport({
    //   type: ReportActionTypes.listFailReport,
    //   payload: { pageKey, err },
    // })
    console.error('fetchReport fail', err);
    throw err;
  }
}
