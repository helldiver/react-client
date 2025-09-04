import React, { useState } from 'react';
import ReactDom from 'react-dom';

import { PageWrapper } from '../../components/PageWrapper';
import { ReportMeterTable } from '../../components/Table/ReportMeterTable';
import { ReportSearchForm, toolOption } from '../../components/Form/ReportSearchForm';
import { getHierarchyMetVal } from '../../utils/ITRI_utils/calc';
import { LoginValidator } from '../../components/LoginValidator';
import { fetchReport } from '../../utils/ITRI_utils/fetch';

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

export const MeterReportPage = React.memo(
  (props: IReportPageProps) => {
    const [data, setData] = useState<IRemoteData>(INIT_VAL);
    const [showAdjVal, setShowAdjVal] = useState(false);
    const [query, setQuery] = useState();
    const metDataWithHierachy = getHierarchyMetVal(data, query);

    const handleSubmit = (data: IRemoteData, query: IReportQuery) => {
      ReactDom.unstable_batchedUpdates(() => {
        setData(data);
        setQuery(query);
      });
    };

    const reportState = {
      showAdjVal,
      query,
    };

    const formMethods = {
      setDataAndQuery: handleSubmit,
      setShowAdjVal: setShowAdjVal,
      customFetchMethod: fetchReport,
    };

    const customFormTool: toolOption[] = ['calcAdjDiff'];

    return (
      <PageWrapper title="系統用電查詢">
        <LoginValidator requireLogin={true} expectScopes={['report']}>
          <ReportSearchForm methods={formMethods} customTool={customFormTool} />
          <ReportMeterTable meterData={metDataWithHierachy} reportState={reportState} />
        </LoginValidator>
      </PageWrapper>
    );
  },
  () => true,
);
