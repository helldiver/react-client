import React, { useEffect } from 'react';

import { MUICustomDataTable, ICustomTabelOptions } from './HOCs/MUIDataTable';
import { isToday } from '../../utils/date';
import { fmtLocalDate } from '../../utils/date';
import { renderDataVal } from '../../utils/ITRI_utils/dataTransform';

import { ISpace, IReportQuery } from '../../interface/Report';
import { IReactComProps } from '../../utils/types';
import { MUIDataTableColumn } from 'mui-datatables';

interface IReportTableProps extends IReactComProps {
  spaceData: ISpace[];
  reportState: {
    query: IReportQuery;
    showAdjVal: boolean;
  };
}
// todo: 確定顯示資料及正確性後，修正顯示欄位
const EACH_FEATURE = ['照明', '設備動力', '插座', '小型風機'];

const customFilterColumns = [
  {
    value: 'spaceProps',
    text: '空間種類',
    options: [],
  },
  {
    value: 'spaceBelong',
    text: '空間歸屬',
    options: [],
  },
  {
    value: 'floor',
    text: '樓層',
    options: [],
  },
];

const customSumableColumns = [
  // { key: 'adjTotal', text: '調整後小計' },
  // { key: 'adjAvg', text: '調整後日均值' },
  { key: 'feature_0', text: '照明' },
  { key: 'feature_1', text: '設備動力' },
  { key: 'feature_2', text: '插座' },
  { key: 'feature_3', text: '小型風機' },
  // { key: 'feature_4', text: '空調系統分攤' },
  { key: 'total', text: '小計' },
  // { key: 'adjTotal', text: '校正小計' },
  // { key: 'avg', text: '日均值' },
];

export const ReportSpaceTable = React.memo(({ spaceData, reportState }: IReportTableProps) => {
  const { showAdjVal, query } = reportState;
  const todayOrNot = (query && isToday(query.to)) || false;
  const isShowToolbar = !!query;

  const tableData = spaceData.map(space => {
    return Object.assign(
      {
        spaceUid: space.info.spaceUid,
        spaceName: space.info.spaceName,
        spaceType: space.info.spaceType,
        spaceProps: space.info.spaceType === '不分類' ? '公共空間' : '獨立空間',
        spaceBelong: space.info.spaceBelong,
        belongSpaces: space.info.spaceSize,
        floor: space.info.floor,
        spaceSize: space.info.spaceSize,
        total: renderDataVal(space.total),
        avg: renderDataVal(space.avg),
        adjTotal: renderDataVal(space.adjTotal),
        adjAvg: (!todayOrNot && renderDataVal(space.adjAvg)) || '-',
      },
      ...EACH_FEATURE.map((feature, idx) => ({
        ['feature_' + idx]: (space.eachFeatureVal && renderDataVal(space.eachFeatureVal[idx])) || 0,
      })),
    );
  });

  const INIT_SPACE_HEADER: MUIDataTableColumn[] = [
    {
      name: 'spaceUid',
      label: '空間編號',
      options: {
        filter: true,
        filterType: 'textField',
        sort: false,
      },
    },
    {
      name: 'spaceName',
      label: '空間名稱',
      options: {
        filter: true,
        filterType: 'textField',
        sort: false,
      },
    },
    {
      name: 'spaceType',
      label: '空間類別',
      options: {
        filter: true,
        filterType: 'dropdown',
        sort: false,
      },
    },
    {
      name: 'spaceBelong',
      label: '空間歸屬',
      options: {
        filter: true,
        filterType: 'dropdown',
        sort: false,
      },
    },
    {
      name: 'floor',
      label: '樓層',
      options: {
        filter: true,
        filterType: 'dropdown',
        sort: false,
      },
    },
    // {
    //   name: 'spaceSize',
    //   label: '空間面積',
    //   options: {
    //     filter: false,
    //     sort: false,
    //   },
    // },
    ...EACH_FEATURE.reduce((acc: MUIDataTableColumn[], feature: string, idx: number) => {
      acc.push({
        name: 'feature_' + idx,
        label: feature,
        options: {
          filter: false,
          sort: false,
        },
      });
      return acc;
    }, []),
    {
      name: 'total',
      label: '小計',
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
    {
      name: 'adjTotal',
      label: '校正後用電量小計',
      options: {
        filter: false,
        sort: false,
        display: showAdjVal ? 'true' : 'excluded',
        download: showAdjVal,
      },
    },
    // {
    //   name: 'adjAvg',
    //   label: '校正後用日均用電',
    //   options: {
    //     filter: false,
    //     sort: false,
    //     display: showAdjVal ? 'true' : 'excluded',
    //     download: showAdjVal,
    //   },
    // },
  ];

  const TABLE_CONF: ICustomTabelOptions = {
    filterType: 'dropdown',
    responsive: 'scroll',
    selectableRows: 'none',
    toolbarOptions: (isShowToolbar && ['filter', 'time']) || [],
    footerOptions: ['sum', 'sumOnDownload'],
    customSumableColumns,
    customFilterColumns,
    query,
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
  useEffect(() => {}, [showAdjVal]);
  return <MUICustomDataTable title="" columns={INIT_SPACE_HEADER} data={tableData} options={TABLE_CONF} />;
});
