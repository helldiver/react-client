import React, { useEffect } from 'react';
import * as Highcharts from 'highcharts';
import drilldown from 'highcharts/modules/drilldown';
import HighchartsMore from 'highcharts/highcharts-more';
import Gauge from 'highcharts/modules/solid-gauge';

const HCTheme = require('../ui/HCTheme.json');

interface IChartProps {
  chartConf: {
    [key: string]: any;
  };
}

const styles = {
  div: {},
};

export const Chart = ({ chartConf }: IChartProps) => {
  const id = `Chart_${Math.round(Math.random() * 1000)}`;
  HighchartsMore(Highcharts);
  Gauge(Highcharts);
  drilldown(Highcharts);
  useEffect(() => {
    Highcharts.setOptions(HCTheme);
    Highcharts.chart(id, chartConf);
  });
  return <div id={id} style={styles.div} />;
};
