import React from 'react';

import { customMerge } from '../../utils/ITRI_utils/dataTransform';

import { Chart } from '../../ui/Chart';

import { ISpace } from '../../interface/Report';
interface IReportBarChartWithDrillProps {
  spaceData: ISpace[];
  showAdjVal?: boolean;
  customConf?: any;
}

interface IFloorCol {
  [key: string]: ISpace[];
}

interface ISeries {
  name: string;
  id?: string;
  y: number;
  drilldown?: string;
}

function floor2Num(floor: ISeries) {
  return Number(
    floor.name
      .replace('F', '')
      .replace('B', '-')
      .replace('R', '100'),
  );
}

export const ReportBarChartWithDrill = ({ spaceData, customConf = {}, showAdjVal }: IReportBarChartWithDrillProps) => {
  function calcVal(category: ISpace[]) {
    let val = 0;
    category.forEach(el => {
      val += showAdjVal ? el.adjTotal || 0 : el.total || 0;
    });
    return Math.floor(val);
  }

  const floorCol: IFloorCol = spaceData.reduce((tempCol: any, space) => {
    if (!space.info.floor) {
      return { ...tempCol };
    }
    tempCol[space.info.floor] = tempCol[space.info.floor] ? [...tempCol[space.info.floor], space] : [space];
    return tempCol;
  }, {});

  const floorColGen = function() {
    const SeriesData = Object.keys(floorCol).map(floor => {
      const sumVal = calcVal(floorCol[floor]);
      return {
        name: floor,
        y: sumVal,
        drilldown: floor,
      };
    });
    return SeriesData;
  };

  const floorGen = function() {
    const floors = Object.keys(floorCol).map(key => {
      const eachFloor = floorCol[key].map(el => {
        const { info, total, adjTotal } = el;
        const { spaceName, spaceUid } = info;
        return {
          name: `${spaceUid}${spaceName.length > 10 ? spaceName.slice(0, 10).concat('...') : spaceName}`,
          id: spaceUid,
          y: showAdjVal ? adjTotal : total,
        };
      });
      return {
        name: key,
        id: key,
        data: eachFloor,
      };
    });
    return floors;
  };

  const INIT_CHART_CONF = {
    chart: {
      type: 'column',
      height: '43%',
      spacingTop: 30,
      inverted: true,
      zoomType: 'x',
    },
    title: {
      text: '',
    },
    xAxis: {
      type: 'category',
      title: {
        text: '空間',
      },
      labels: {
        // useHTML: true,
        autoRotation: [-10, -20, -30, -40, -50, -60, -70, -80, -90],
        // staggerLines: 2,
      },
    },
    yAxis: {
      title: {
        text: '用電量',
      },
    },
    legend: {
      enabled: false,
    },
    plotOptions: {
      series: {
        borderWidth: 0,
        dataLabels: {
          enabled: true,
          format: '{point.y:.2f}',
          borderWidth: 0,
          style: {
            textOutline: 'none',
            color: '#fff',
          },
        },
      },
      column: {
        dataLabels: {
          style: {
            textOutline: 'none',
            color: '#fff',
          },
        },
      },
    },

    tooltip: {
      headerFormat: '<span style="font-size:16px;">{series.name}</span><br>',
      pointFormat: '<span>{point.name}</span>: <b>{point.y:.2f}</b> of total<br/>',
    },

    series: [
      {
        name: 'floor',
        colorByPoint: true,
        data: !!spaceData.length && floorColGen().sort((a, b) => floor2Num(a) - floor2Num(b)),
      },
    ],

    drilldown: {
      activeAxisLabelStyle: {
        textDecoration: 'none',
        color: '#FFFFFF',
      },
      uniqueNames: false,
      series: spaceData && floorGen(),
    },
  };

  const ADJ_CHART_CONF = customMerge(INIT_CHART_CONF, customConf, 2);
  return <Chart chartConf={ADJ_CHART_CONF} />;
};
