import React from 'react';

import { useToast, TOAST_NOTIFI_TIMEOUT } from '../../store/application/context';
import { MUICustomDataTable, ICustomTabelOptions } from './HOCs/MUIDataTable';
import { isToday } from '../../utils/date';
import { fmtLocalDate } from '../../utils/date';
import { fetchMainMeterPageReportCsv } from '../../utils/ITRI_utils/fetch';
import { renderDataVal } from '../../utils/ITRI_utils/dataTransform';
import { DEV_TAG, DEV_NAME, AC_EQUIPTYPE_NAME, AC_EQUIPTYPE_TAG } from '../../utils/ITRI_utils/sysNameMap';

import { ToastType } from '../../ui/Toast';

import { IRemoteMainMeterData, IReportQuery, IRemoteMainMeterCsvLog } from '../../interface/Report';
import { IReactComProps } from '../../utils/types';
import { MUIDataTableColumn } from 'mui-datatables';

interface IReportTableProps extends IReactComProps {
  meterData: IRemoteMainMeterData;
  reportState: {
    query: IReportQuery;
    showAdjVal: boolean;
  };
}

interface IMainMeterReportCsv {
  時間: string;
  電錶系統: string;
  用電量: number;
}

interface IMainMeterReportTable {
  [key: string]: string;
}

export const ReportACSysMeterTable = React.memo(({ meterData, reportState }: IReportTableProps) => {
  const { logs: sysData, AIRCON_SYS: ACData } = meterData;
  const { query } = reportState;
  const todayOrNot = query && isToday(query.to);
  const isShowToolbar = !!query;
  const pushToast = useToast();

  async function fetchCsvData(from: number, to: number) {
    try {
      const reportData = await fetchMainMeterPageReportCsv(from, to);
      const [sysCsvRemoteData, ...acCsvRemoteData] = reportData.data.logs;
      const sortedSysRemoteData = DEV_TAG.reduce(
        (acc: IRemoteMainMeterCsvLog[], tag) => acc.concat(sysCsvRemoteData.filter(data => data.tagNo === tag)),
        [],
      );
      const sysCsvData = sortedSysRemoteData
        .filter(({ tagNo }) => tagNo !== 'VCB4_KWH')
        .map(({ tagNo, ...data }) => {
          const devNameIdx = DEV_TAG.findIndex(el => el === tagNo);
          return {
            時間: fmtLocalDate('YYYY/MM/DD', data.time),
            設備名稱: tagNo,
            電錶系統: DEV_NAME[devNameIdx],
            用電量: data.diff,
          };
        });

      const acCsvData = acCsvRemoteData.reduce((equipTypeAcc: IMainMeterReportCsv[], equipTypeData) => {
        const timeKeys = [...new Set(equipTypeData.map(data => data.time))];

        const dataSortBytime = timeKeys.map(timeKey => ({
          時間: fmtLocalDate('YYYY/MM/DD', timeKey),
          設備名稱: equipTypeData[0].ACEquipType,
          電錶系統: AC_EQUIPTYPE_NAME[AC_EQUIPTYPE_TAG.findIndex(el => el === equipTypeData[0].ACEquipType)],
          用電量: equipTypeData.reduce((acc, cur) => {
            return (acc += cur.time === timeKey ? cur.diff : 0);
          }, 0),
        }));
        return [...equipTypeAcc, ...dataSortBytime];
      }, []);

      const acDiffVal = acCsvData.reduce(
        (acc, curCsvData) => {
          return {
            ...acc,
            [curCsvData['時間']]: acc[curCsvData['時間']] ? (acc[curCsvData['時間']] += curCsvData['用電量']) : curCsvData['用電量'],
          };
        },
        {} as any,
      );

      const lfCsvData = sysCsvRemoteData
        .filter(({ tagNo }) => tagNo === 'VCB4_KWH')
        .map(vcb4 => {
          const timeKey = fmtLocalDate('YYYY/MM/DD', vcb4.time);
          const val = vcb4.diff - acDiffVal[timeKey];
          return {
            時間: timeKey,
            設備名稱: 'LITTL_FAN',
            電錶系統: '小型風機',
            用電量: val,
          };
        });

      const combinedCsvData = [...sysCsvData, ...lfCsvData, ...acCsvData];
      const typeConvertedData = combinedCsvData.map(data => ({
        ...data,
        用電量: data['用電量'].toFixed(2),
      }));
      return typeConvertedData;
    } catch (err) {
      pushToast('查詢資料失敗', ToastType.error, TOAST_NOTIFI_TIMEOUT);
      return;
    }
  }

  const tableData = sysData.map(meter => {
    const devName = DEV_NAME[DEV_TAG.findIndex(el => el === meter.tagNo)];
    return {
      systemType: devName,
      diffVal: renderDataVal(meter.diff),
      errorMsg: (meter.diff !== undefined && meter.diff >= 0 && '-') || '異常',
      avg: (!todayOrNot && renderDataVal(meter.avg)) || '-',
    };
  });
  const reorderedTableData = DEV_NAME.map(devName => tableData.find(el => el.systemType === devName)).filter(
    Boolean,
  ) as IMainMeterReportTable[];

  const acTableData = ACData.map(meter => {
    const AcName = AC_EQUIPTYPE_NAME[AC_EQUIPTYPE_TAG.findIndex(el => el === meter.tagNo)];
    return {
      systemType: AcName,
      diffVal: renderDataVal(meter.diff),
      errorMsg: (meter.diff !== undefined && meter.diff >= 0 && '-') || '異常',
      avg: (!todayOrNot && renderDataVal(meter.avg)) || '-',
    };
  });

  const TABLE_CONF: ICustomTabelOptions = {
    filterType: 'dropdown',
    responsive: 'scroll',
    selectableRows: 'none',
    toolbarOptions: (isShowToolbar && ['time', 'csv']) || [],
    query,
    customCsvFetchMethod: fetchCsvData,
    extraData: reorderedTableData,
    download: isShowToolbar,
    print: false,
    search: false,
    pagination: false,
    filter: false,
    viewColumns: false,
    downloadOptions: query && {
      filename: fmtLocalDate('MM月DD日HH時', query.from) + '-' + fmtLocalDate('MM月DD日HH時', query.to) + '.csv',
      separator: ',',
    },
  };

  return (
    <MUICustomDataTable
      title=""
      columns={INIT_MET_HEADER}
      data={acTableData}
      options={TABLE_CONF}
      customThemeOverride={outerTableOverrides}
    />
  );
});

const INIT_MET_HEADER: MUIDataTableColumn[] = [
  {
    name: 'systemType',
    label: '空調設備類型',
    options: {
      filter: true,
      sort: false,
      download: true,
    },
  },
  {
    name: 'diffVal',
    label: '用電量',
    options: {
      filter: false,
      sort: false,
    },
  },
  // {
  //   name: 'avg',
  //   label: '日均用電',
  //   options: {
  //     filter: false,
  //     sort: false,
  //   },
  // },
];

const outerTableOverrides = {
  MUIDataTableHeadCell: {
    fixedHeader: {
      fontSize: '2.2rem',
    },
  },
  MUIDataTableBodyCell: {
    root: {
      color: '#fff',
      fontWeight: 400,
      maxWidth: '270px',
      minWidth: '100px',
      padding: '20px 16px 20px 20px',
      fontSize: '1.5rem',
    },
  },
  MUIDataTableBody: {
    emptyTitle: {
      fontSize: '1.5rem',
      textAlign: 'center',
    },
  },
};
