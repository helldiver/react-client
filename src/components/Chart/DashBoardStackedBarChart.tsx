import React, { useState, useEffect } from 'react';
import withWidth, { WithWidth } from '@material-ui/core/withWidth';

import { customMerge } from '../../utils/ITRI_utils/dataTransform';
import { DEV_NAME, DEV_TAG } from '../../utils/ITRI_utils/sysNameMap';

import { Chart } from '../../ui/Chart';

interface IDashBoardStackedBarChartProps extends WithWidth {
  hcData: any;
  customConf?: any;
}

let viewHeight = Math.max(document.documentElement.clientHeight, window.innerHeight || 0);
let fontSize = parseFloat(getComputedStyle(document.documentElement).fontSize || '');

export const DashBoardStackedBarChart = withWidth()((props: IDashBoardStackedBarChartProps) => {
  const { hcData, customConf, width } = props;
  const [windowInfo, setWindowInfo] = useState({ viewHeight, fontSize });
  useEffect(() => {
    let viewHeight = Math.max(document.documentElement.clientHeight, window.innerHeight || 0);
    let fontSize = parseFloat(getComputedStyle(document.documentElement).fontSize || '');
    setWindowInfo({
      viewHeight,
      fontSize,
    });
  }, [document.documentElement.clientHeight, window.innerHeight]);

  const ChartHeight = windowInfo.viewHeight - (width === 'lg' ? 25 : width === 'md' ? 23 : width === 'xs' ? 21 : 20) * windowInfo.fontSize;
  const INIT_CHART_CONF = {
    chart: {
      zoomType: 'x',
      type: 'column',
      spacingTop: 30,
      height: `${ChartHeight}px`,
    },
    time: {
      timezoneOffset: -8 * 60,
    },
    title: {
      text: '',
    },
    legend: {
      align: 'left',
      verticalAlign: 'middle',
      layout: 'vertical',
      itemMarginBottom: 20,
    },
    tooltip: {
      formatter: function() {
        return `<span style="font-size:1rem; padding-top:1rem;">總計： ${this.point.stackTotal.toFixed(2)} KWH</span><br/>
        <span style="color:${this.point.color}">\u25CF</span> ${this.series.name}： <b>${this.point.y.toFixed(2)} KWH</b>
        `;
      },
      useHTML: true,
    },
    plotOptions: {
      dataLabels: {
        enabled: false,
      },
      column: {
        borderWidth: 0,
      },
      series: {
        stacking: 'normal',
      },
    },
    xAxis: {
      type: 'datetime',
      categories: (!!Object.keys(hcData).length && hcData[DEV_TAG[0]].map((data: any) => new Date(data[0]))) || '',
      title: {
        text: '',
      },
      labels: {
        align: 'center',
        autoRotation: [-10, -20, -30, -40, -50, -60, -70, -80, -90],
        format: '{value: %H:%M }',
        y: 20,
      },
    },
    yAxis: {
      min: 0,
      title: {
        text: '',
      },
    },
    series: DEV_TAG.map((key, idx) => {
      return {
        name: DEV_NAME[idx],
        data: hcData[key],
        stack: key === 'VCBM_KWH' ? 'parent' : 'child',
      };
    }),
  };
  const ADJ_CHART_CONF = customMerge(INIT_CHART_CONF, customConf || {}, 2);
  return <Chart chartConf={ADJ_CHART_CONF} />;
});
