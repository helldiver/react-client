import React from 'react';

import { MUICustomDataTable, ICustomTabelOptions } from './HOCs/MUIDataTable';
import { isToday } from '../../utils/date';
import { fmtLocalDate } from '../../utils/date';
import { renderDataVal } from '../../utils/ITRI_utils/dataTransform';
import { DEV_TAG, DEV_NAME, AC_EQUIPTYPE_NAME, AC_EQUIPTYPE_TAG } from '../../utils/ITRI_utils/sysNameMap';

import { IRemoteMainMeterData, IReportQuery } from '../../interface/Report';
import { IReactComProps } from '../../utils/types';
import { MUIDataTableColumn } from 'mui-datatables';

interface IReportTableProps extends IReactComProps {
  meterData: IRemoteMainMeterData;
  reportState: {
    query: IReportQuery;
    showAdjVal: boolean;
  };
}

interface IMainMeterReportTable {
  [key: string]: string;
}

export const ReportMainMeterTable = React.memo(({ meterData, reportState }: IReportTableProps) => {
  const { logs: sysData } = meterData;
  const { query } = reportState;
  const todayOrNot = query && isToday(query.to);
  const isShowToolbar = !!query;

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

  const TABLE_CONF: ICustomTabelOptions = {
    filterType: 'dropdown',
    responsive: 'scroll',
    selectableRows: 'none',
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
      data={reorderedTableData}
      options={TABLE_CONF}
      customThemeOverride={tableOverrides}
    />
  );
});

const INIT_MET_HEADER: MUIDataTableColumn[] = [
  {
    name: 'systemType',
    label: '系統類型',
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

const tableOverrides = {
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
