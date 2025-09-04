import React, { useState } from 'react';
import ReactDom from 'react-dom';

import { PageWrapper } from '../../components/PageWrapper';
import { ReportMainMeterTable } from '../../components/Table/ReportMainMeterTable';
import { ReportACSysMeterTable } from '../../components/Table/ReportACSysMeterTable';
import { FanAndAirConTransfrom, acTransfrom } from '../../utils/ITRI_utils/dataTransform';
import { LoginValidator } from '../../components/LoginValidator';
import { fetchMainMeterPageReport } from '../../utils/ITRI_utils/fetch';
import { ReportSearchForm } from '../../components/Form/ReportSearchForm';

import { Grid } from '../../ui/layout/Grid';

import { RouteComponentProps } from '@reach/router';
import { IReactComProps } from '../../utils/types';
import { IRemoteMainMeterData, IReportQuery } from '../../interface/Report';

interface IReportPageProps extends IReactComProps, RouteComponentProps {}

const INIT_DATA = {
  logs: [],
  AIRCON_SYS: [],
};

export const MainMeterReportPage = React.memo(
  (props: IReportPageProps) => {
    const [data, setData] = useState<IRemoteMainMeterData>(INIT_DATA);
    const [showAdjVal, setShowAdjVal] = useState(false);
    const [query, setQuery] = useState();

    const handleSubmit = (data: IRemoteMainMeterData, query: IReportQuery) => {
      const { AIRCON_SYS } = data;
      const dataWithLtlFan = FanAndAirConTransfrom(data, query);
      const dataWithAcDetail = acTransfrom(AIRCON_SYS, query);
      ReactDom.unstable_batchedUpdates(() => {
        setData({
          logs: dataWithLtlFan,
          AIRCON_SYS: dataWithAcDetail,
        });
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
      customFetchMethod: fetchMainMeterPageReport,
    };

    return (
      <PageWrapper title="系統總表">
        <LoginValidator requireLogin={true} expectScopes={['report']}>
          <ReportSearchForm methods={formMethods} />
          <Grid container spacing={3}>
            <Grid item xs={6}>
              <ReportMainMeterTable meterData={data} reportState={reportState} />
            </Grid>
            <Grid item xs={6}>
              <ReportACSysMeterTable meterData={data} reportState={reportState} />
            </Grid>
          </Grid>
        </LoginValidator>
      </PageWrapper>
    );
  },
  () => true,
);
