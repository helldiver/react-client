import React, { useMemo } from 'react';

import { isToday } from '../../utils/date';
import { fmtLocalDate } from '../../utils/date';
import { renderDataVal } from '../../utils/ITRI_utils/dataTransform';
import { MUICustomDataTable, ICustomTabelOptions } from './HOCs/MUIDataTable';

import { MUIDataTableColumn } from 'mui-datatables';

import { IDeviceWithLogs, IReportQuery } from '../../interface/Report';
import { IReactComProps } from '../../utils/types';

interface IReportTableProps extends IReactComProps {
  meterData: IDeviceWithLogs[];
  reportState: {
    query: IReportQuery;
    showAdjVal: boolean;
  };
}

export const ReportMaintMeterTable = React.memo((props: IReportTableProps) => {
  const { meterData, reportState } = props;
  const { query, showAdjVal } = reportState;
  const todayOrNot = query && isToday(query.to);
  const isShowToolbar = !!query;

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
      name: 'firstVal',
      label: '起始值',
      options: {
        filter: false,
        sort: false,
      },
    },
    {
      name: 'lastVal',
      label: '結束值',
      options: {
        filter: false,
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
        download: false,
        display: showAdjVal ? 'true' : 'excluded',
      },
    },
    {
      name: 'adjustDiffVal',
      label: '校正後用電量',
      options: {
        filter: false,
        sort: false,
        download: false,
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
    {
      name: 'errorMsg',
      label: '狀態',
      options: {
        filter: true,
        sort: false,
      },
    },
  ];

  const TABLE_CONF: ICustomTabelOptions = {
    filterType: 'dropdown',
    responsive: 'scroll',
    selectableRows: 'none',
    toolbarOptions: (isShowToolbar && ['time']) || [],
    footerOptions: [],
    query,
    download: isShowToolbar,
    filter: isShowToolbar,
    search: isShowToolbar,
    print: false,
    pagination: false,
    expandableRows: false,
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
          <MUICustomDataTable
            title=""
            columns={INIT_MET_HEADER}
            data={tableData}
            options={TABLE_CONF}
            customThemeOverride={customTableOverrides}
          />
        ),
        [props],
      )}
    </>
  );
});

const customTableOverrides = {
  MUIDataTable: {
    responsiveScroll: {
      minHeight: 'calc(100vh - 240px)',
    },
    paper: {
      minHeight: 'calc(100vh - 150px)',
    },
  },
};
