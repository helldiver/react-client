import React from 'react';

import { Chart } from '../../ui/Chart';

interface IDashboardGauge {
  lastVal: number;
  parentVal: number;
}

export function DashboardGauge(props: IDashboardGauge) {
  const { lastVal, parentVal } = props;

  // (function(H) {a
  //   H.wrap(H.Tooltip.prototype, 'hide', function() {
  //   });
  // })(Highchrts);

  const chartConf = {
    chart: {
      type: 'solidgauge',
      backgroundColor: 'none',
      height: '220px',
      margin: 0,
      spacing: 0,
    },

    title: {
      text: '',
    },

    tooltip: {
      enabled: false,
      // borderWidth: 0,
      // backgroundColor: 'none',
      // shadow: false,
      // style: {
      //   fontSize: '16px',
      // },
      // pointFormat:
      //   '<span style="color: #fff">{series.name}</span><br><span style="font-size:2em; color: #fff; font-weight: bold">{point.y}%</span>',
      // positioner: function(labelWidth: number) {
      //   return {
      //     x: (this.chart.chartWidth - labelWidth) / 2,
      //     y: this.chart.plotHeight / 2 + 15,
      //   };
      // },
    },

    pane: {
      startAngle: -180,
      endAngle: 180,
      size: '130%',
      background: [
        {
          // Track for Move
          outerRadius: '60%',
          innerRadius: '50%',
          backgroundColor: '#444',
          borderWidth: 0,
        },
      ],
    },

    yAxis: {
      min: 0,
      max: 100,
      lineWidth: 0,
      tickPositions: [],
    },

    plotOptions: {
      solidgauge: {
        dataLabels: {
          enabled: false,
        },
        animation: {
          duration: 1000,
        },
        linecap: 'round',
        stickyTracking: false,
        rounded: true,
      },
    },

    series: [
      {
        name: 'Move',
        data: [
          {
            color: {
              linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
              stops: [[0, '#4ecfad'], [1, '#266fa2']],
            },
            radius: '60%',
            innerRadius: '50%',
            y: (lastVal / parentVal) * 100,
          },
        ],
      },
    ],
  };

  return <Chart chartConf={chartConf} />;
}
