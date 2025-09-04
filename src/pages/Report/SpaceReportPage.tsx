import React, { useState } from 'react';
import ReactDOM from 'react-dom';

import { PageWrapper } from '../../components/PageWrapper';
import { ReportSpaceTable } from '../../components/Table/ReportSpaceTable';
import { ReportStackedBarChart } from '../../components/Chart/ReportStackedBarChart';
import { ReportBarChartWithDrill } from '../../components/Chart/ReportBarChartWithDrill';
import { getHierarchyMetVal } from '../../utils/ITRI_utils/calc';
import { getValSortBySpace } from '../../utils/ITRI_utils/sort';
import { LoginValidator } from '../../components/LoginValidator';
import { fetchReport } from '../../utils/ITRI_utils/fetch';
import { ReportSearchForm } from '../../components/Form/ReportSearchForm';

import { Tabs } from '../../ui/Tabs';

import { RouteComponentProps } from '@reach/router';
import { IReactComProps } from '../../utils/types';
import { IRemoteData, IReportQuery } from '../../interface/Report';
interface IReportPageProps extends IReactComProps, RouteComponentProps {}

const INIT_VAL: IRemoteData = {
  space: [],
  logs: [],
  device: [],
  deviceInfo: [],
};

const pages = [
  { name: '空間報表', label: 0 },
  { name: '空間直方圖', label: 1 },
  { name: '空間多層直方圖', label: 2 },
  // '圓餅圖',
];

export const SpaceReportPage = React.memo(
  (props: IReportPageProps) => {
    const [currPage, setCurrPage] = useState(pages[0].label);
    const [data, setData] = useState<IRemoteData>(INIT_VAL);
    const [showAdjVal, setShowAdjVal] = useState(false);
    const [query, setQuery] = useState();
    const metDataWithHierachy = getHierarchyMetVal(data, query);
    const meaDataSortBySapce = getValSortBySpace(data, metDataWithHierachy);

    const handleSubmit = (data: IRemoteData, query: IReportQuery) => {
      // for batch update state
      ReactDOM.unstable_batchedUpdates(() => {
        setData(data);
        setQuery(query);
      });
    };

    const reportState = {
      showAdjVal,
      query,
    };

    // const handleTabChange = (e: any) => {
    //   setCurrPage(e);
    // };

    const formMethods = {
      setDataAndQuery: handleSubmit,
      setShowAdjVal: setShowAdjVal,
      customFetchMethod: fetchReport,
    };

    const PageSwitch = () => {
      switch (pages[currPage].label) {
        case 0:
          return <ReportSpaceTable spaceData={meaDataSortBySapce} reportState={reportState} />;
        case 1:
          return <ReportStackedBarChart spaceData={meaDataSortBySapce} showAdjVal={showAdjVal} />;
        case 2:
          return <ReportBarChartWithDrill spaceData={meaDataSortBySapce} showAdjVal={showAdjVal} />;
        default:
          return <ReportSpaceTable spaceData={meaDataSortBySapce} reportState={reportState} />;
      }
    };

    return (
      <PageWrapper title="空間用電查詢">
        <LoginValidator requireLogin={true} expectScopes={['report']}>
          <ReportSearchForm methods={formMethods} />
          <PageSwitch />
        </LoginValidator>
      </PageWrapper>
    );
  },
  () => true,
);
