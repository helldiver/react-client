import React, { useMemo } from 'react';

import { useToast, TOAST_NOTIFI_TIMEOUT } from '../../store/application/context';
import { isToday } from '../../utils/date';
import { fmtLocalDate } from '../../utils/date';
import { fetchMeterPageReportCsv } from '../../utils/ITRI_utils/fetch';
import { renderDataVal } from '../../utils/ITRI_utils/dataTransform';
import { MUICustomDataTable, ICustomTabelOptions } from './HOCs/MUIDataTable';

import { MUIDataTableColumn } from 'mui-datatables';
import { ToastType } from '../../ui/Toast';

import { IDeviceWithLogs, IReportQuery } from '../../interface/Report';
import { IReactComProps } from '../../utils/types';

interface IReportTableProps extends IReactComProps {
  meterData: IDeviceWithLogs[];
  reportState: {
    query: IReportQuery;
    showAdjVal: boolean;
  };
}

interface IMeterReportCsv {
  時間: string;
  系統類型: string;
  空調類型: string;
  設備類型: string;
  設備名稱: string;
  用電量: string;
}

// const TOGGLE_SHOW_HEADER = [];
const customFilterColumns = [
  {
    value: 'systemType',
    text: '系統類型',
    options: [],
  },
  {
    value: 'ACSysType',
    text: '空調類型',
    options: [],
  },
  {
    value: 'ACEquipType',
    text: '設備類型',
    options: [],
  },
];

const customSumableColumns = [
  { key: 'diffVal', text: '用電量' },
  //  { key: 'avg', text: '日均值' }
];
const adjCustomSumableColumns = [
  { key: 'adjustDiffVal', text: '校正後用電量' },
  // { key: 'adjAvg', text: '校正後日均值' }
];

export const ReportMeterTable = React.memo((props: IReportTableProps) => {
  const { meterData, reportState } = props;
  const { query, showAdjVal } = reportState;
  const todayOrNot = query && isToday(query.to);
  const isShowToolbar = !!query;
  const pushToast = useToast();

  const tableData = meterData.map(meter => ({
    uid: meter.uid,
    systemType: meter.info.feature,
    ACEquipName: meter.info.ACEquipName || '-',
    ACEquipType: meter.info.ACEquipType || '-',
    ACSysType: meter.info.ACSysType || '-',
    firstVal: renderDataVal(meter.firstVal),
    lastVal: renderDataVal(meter.lastVal),
    diffVal: renderDataVal(meter.diffVal),
    adjustVal: renderDataVal(meter.adjustVal),
    adjustDiffVal: renderDataVal(meter.adjustDiffVal),
    errorMsg: (meter.diffVal !== undefined && meter.diffVal >= 0 && '-') || '異常',
    avg: (!todayOrNot && renderDataVal(meter.avg)) || '-',
    adjAvg: (!todayOrNot && renderDataVal(meter.adjAvg)) || '-',
  }));

  const INIT_MET_HEADER: MUIDataTableColumn[] = [
    {
      name: 'uid',
      label: '電錶編號',
      options: {
        filter: true,
        filterType: 'textField',
        sort: false,
      },
    },
    {
      name: 'systemType',
      label: '系統類型',
      options: {
        filter: true,
        sort: false,
      },
    },
    {
      name: 'ACSysType',
      label: '空調類型',
      options: {
        filter: true,
        sort: false,
      },
    },
    {
      name: 'ACEquipType',
      label: '設備類型 ',
      options: {
        filter: true,
        sort: false,
      },
    },
    {
      name: 'ACEquipName',
      label: '設備名稱',
      options: {
        filter: true,
        sort: false,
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
    {
      name: 'adjustVal',
      label: '差異值',
      options: {
        filter: false,
        sort: false,
        display: showAdjVal ? 'true' : 'excluded',
      },
    },
    {
      name: 'adjustDiffVal',
      label: '校正後用電量',
      options: {
        filter: false,
        sort: false,
        display: showAdjVal ? 'true' : 'excluded',
      },
    },
    // {
    //   name: 'avg',
    //   label: '日均量',
    //   options: {
    //     filter: false,
    //     sort: false,
    //     display: 'true',
    //   },
    // },
    // {
    //   name: 'adjAvg',
    //   label: '校正後日均量',
    //   options: {
    //     filter: false,
    //     sort: false,
    //     display: showAdjVal ? 'true' : 'excluded',
    //   },
    // },
    {
      name: 'errorMsg',
      label: '狀態',
      options: {
        filter: true,
        sort: false,
      },
    },
  ];

  async function fetchCsvData(from: number, to: number) {
    try {
      const remoteCsvData = await fetchMeterPageReportCsv(from, to);
      const meterCsvData: IMeterReportCsv[] = remoteCsvData.data.logs.map(data => {
        return {
          時間: fmtLocalDate('YYYY/MM/DD', data.time),
          系統類型: data.feature || '-',
          空調類型: data.ACSysType || '-',
          設備類型: data.ACEquipType || '-',
          設備名稱: data.ACEquipName || '-',
          用電量: data.diff.toFixed(2),
        };
      });
      return meterCsvData;
    } catch (err) {
      pushToast('查詢資料失敗', ToastType.error, TOAST_NOTIFI_TIMEOUT);
      return;
    }
  }

  const TABLE_CONF: ICustomTabelOptions = {
    filterType: 'dropdown',
    responsive: 'scroll',
    selectableRows: 'none',
    toolbarOptions: (isShowToolbar && ['time', 'filter', 'csv']) || [],
    footerOptions: ['sum'],
    customSumableColumns: showAdjVal ? [...customSumableColumns, ...adjCustomSumableColumns] : customSumableColumns,
    query,
    customCsvFetchMethod: fetchCsvData,
    download: isShowToolbar,
    filter: false,
    print: false,
    search: false,
    pagination: false,
    expandableRows: true,
    customFilterColumns,
    // renderExpandableRow: (rowData: any, rowMeta: any) => {
    //   const spaceRowData = rowData.find((el: any) => el.label === 'spaces');
    //   if (!spaceRowData) {
    //     return (
    //       <TableRow>
    //         <TableCell colSpan={rowData.length}>無共用空間</TableCell>
    //       </TableRow>
    //     );
    //   }
    //   const spaces = getSpaces(spaceRowData);
    //   return (
    //     <TableRow>
    //       <TableCell colSpan={rowData.length}>共用空間: {spaces}</TableCell>
    //     </TableRow>
    //   );
    // },
    onDownload: (buildHead, buildBody, columns, data) => {
      return (
        buildHead(
          columns.map((column: any) => ({
            name: column.label,
            download: column.download,
          })),
        ) + buildBody(data)
      );
    },
    downloadOptions: query && {
      filename: fmtLocalDate('MM月DD日HH時', query.from) + '-' + fmtLocalDate('MM月DD日HH時', query.to) + '.csv',
      separator: ',',
    },
  };

  return (
    <>
      {useMemo(
        () => (
          <MUICustomDataTable title="" columns={INIT_MET_HEADER} data={tableData} options={TABLE_CONF} />
        ),
        [props],
      )}
    </>
  );
});
