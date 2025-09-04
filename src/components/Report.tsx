import React, { useState } from 'react';
import { createMuiTheme, MuiThemeProvider } from '@material-ui/core/styles';

import { Tabs } from '../ui/Tabs';

import { ReportSpaceTable } from './Table/ReportSpaceTable';
import { ReportStackedBarChart } from './Chart/ReportStackedBarChart';
import { ReportBarChartWithDrill } from './Chart/ReportBarChartWithDrill';

import { ISpace } from '../interface/Report';
import { IReactComProps } from '../utils/types';

interface IReportProps extends IReactComProps {
  spaceData: ISpace[];
}

const pages = [
  { name: '空間報表', label: 0 },
  { name: '空間直方圖', label: 1 },
  { name: '空間多層直方圖', label: 2 },
  // '圓餅圖',
];

export const Report = ({ spaceData, ...props }: IReportProps) => {
  const [currPage, setCurrPage] = useState(pages[0].label);
  const handleTabChange = (e: any) => {
    setCurrPage(e);
  };

  const PageSwitch = () => {
    switch (pages[currPage].label) {
      case 0:
        return <ReportSpaceTable spaceData={spaceData} />;
      case 1:
        return <ReportStackedBarChart spaceData={spaceData} />;
      case 2:
        return <ReportBarChartWithDrill spaceData={spaceData} />;
      // case('圓餅圖'):
      //   return(<PieChart></PieChart>);
      default:
        return <ReportSpaceTable spaceData={spaceData} />;
    }
  };

  return (
    <>
      <Tabs pages={pages} value={currPage} onChange={handleTabChange} centered={true} />
      <MuiThemeProvider theme={getMuiTheme()}>
        <PageSwitch />
      </MuiThemeProvider>
    </>
  );
};

const getMuiTheme = () =>
  createMuiTheme({
    overrides: {},
    palette: {
      type: 'dark',
      primary: {
        main: '#2196F3',
      },
    },
    typography: {
      fontFamily: [
        '微軟正黑體',
        '-apple-system',
        'BlinkMacSystemFont',
        '"Segoe UI"',
        'Roboto',
        '"Helvetica Neue"',
        'Arial',
        'sans-serif',
        '"Apple Color Emoji"',
        '"Segoe UI Emoji"',
        '"Segoe UI Symbol"',
      ].join(','),
    },
  } as any);
