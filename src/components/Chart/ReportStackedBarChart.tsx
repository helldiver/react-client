import React from 'react';

import { DEV_NAME_NO_SYS } from '../..//utils/ITRI_utils/sysNameMap';

import { Chart } from '../../ui/Chart';

import { ISpace } from '../../interface/Report';

interface IReportStackedBarChartProps {
  spaceData: ISpace[];
  showAdjVal?: boolean;
}
export const ReportStackedBarChart = (props: IReportStackedBarChartProps) => {
  const { spaceData, showAdjVal } = props;
  const DEV_NAME_NO_SYS_ROOT = DEV_NAME_NO_SYS.slice(1, 5);
  const cateGen = function() {
    let tempArr: Array<any> = [];
    if (spaceData) {
      spaceData.forEach(item =>
        showAdjVal
          ? item.adjEachFeatureVal &&
            item.adjEachFeatureVal.map((val, idx) => {
              tempArr[idx] = tempArr[idx] ? [...tempArr[idx], val] : [val];
            })
          : item.eachFeatureVal &&
            item.eachFeatureVal.map((val, idx) => {
              tempArr[idx] = tempArr[idx] ? [...tempArr[idx], val] : [val];
            }),
      );
    }
    return tempArr;
  };
  const cateArr = cateGen();

  const chartConf = {
    chart: {
      zoomType: 'x',
      type: 'bar',
      height: '43%',
      spacingTop: 30,
    },
    title: {
      text: '',
    },
    legend: {
      enabled: false,
    },
    tooltip: {
      headerFormat: '<span style="font-size:1rem;">{point.x}</span><br>',
      pointFormat: '<span style="color:{point.color}">\u25CF</span> {series.name}: <b>{point.y:.2f}</b><br/>',
    },
    plotOptions: {
      series: {
        stacking: 'normal',
      },
    },
    xAxis: {
      categories: (spaceData && spaceData.map(data => data.info.spaceName)) || '',
      title: {
        text: '',
      },
      labels: {
        align: 'center',
        autoRotation: [-10, -20, -30, -40, -50, -60, -70, -80, -90],
      },
    },
    yAxis: {
      min: 0,
      title: {
        text: '用電量',
      },
    },
    series: DEV_NAME_NO_SYS_ROOT.map((cate, idx) => ({
      name: cate,
      data: cateArr[idx],
    })) || [
      {
        name: '',
        data: [],
      },
    ],
  };
  return <Chart chartConf={chartConf} />;
};
