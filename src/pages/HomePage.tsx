import React, { useState, useEffect, useMemo } from 'react';
import styled from 'styled-components';
import { RouteComponentProps } from '@reach/router';

import { fetchHomePageReport, fetchMainMeterPageReport } from '../utils/ITRI_utils/fetch';
import { fmtLocalDate } from '../utils/date';
import { dataToChart, dataToPanel, ltlFanTransfrom, FanAndAirConTransfrom } from '../utils/ITRI_utils/dataTransform';
import { DEV_TAG, DEV_NAME } from '../utils/ITRI_utils/sysNameMap';
import { useToast, TOAST_NOTIFI_TIMEOUT } from '../store/application/context';

import { screenSize } from '../comm/screenSize';
import { Grid } from '../ui/layout/Grid';
import { Paper } from '../ui/Paper';
import { ToastType } from '../ui/Toast';
import { Typography } from '../ui/Typography';
import { PageWrapper } from '../components/PageWrapper';
import { LoginValidator } from '../components/LoginValidator';
import { DashBoardStackedBarChart } from '../components/Chart/DashBoardStackedBarChart';

interface IHomePageProps extends RouteComponentProps {}

interface IHomePageStates {
  panelData: {
    [key: string]: any;
  };
  hcData: {
    [key: string]: [string | number][];
  };
}

const INIT_STATE = {
  總用電量: {},
  照明: {},
  插座: {},
  設備動力: {},
  小型風機: {},
  空調主機設備: {},
};

export const HomePage = React.memo((propd: IHomePageProps) => {
  const [state, setState] = useState<IHomePageStates>({ panelData: INIT_STATE, hcData: {} });
  const pushToast = useToast();
  const todayStart = new Date().setHours(0, 0, 0, 0);
  const todayEnd = new Date().setHours(23, 59, 59, 59);

  async function getRemoteData() {
    return Promise.all([fetchHomePageReport(todayStart, todayEnd), fetchMainMeterPageReport(todayStart, todayEnd)]);
  }

  async function getProcessedRemoteData() {
    try {
      const [remoteChartData, remotePanelData] = await getRemoteData();
      const chartDataWithLtlFan = ltlFanTransfrom(remoteChartData.data.logs);
      const panelDataWithLtlFan = FanAndAirConTransfrom(remotePanelData.data, { from: new Date(todayStart), to: new Date(todayEnd) });
      const hcData = dataToChart(chartDataWithLtlFan);
      const panelData = dataToPanel(panelDataWithLtlFan);

      const tagNoMap: any = {};
      DEV_TAG.forEach(tagNo => {
        tagNoMap[tagNo] = panelData.find(dev => dev.tagNo === tagNo);
      });
      setState({
        hcData,
        panelData: tagNoMap,
      });
    } catch (error) {
      pushToast('查詢資料失敗 ', ToastType.error, TOAST_NOTIFI_TIMEOUT);
    }
  }

  useEffect(() => {
    getProcessedRemoteData();
  }, []);

  function genGauge() {
    const { panelData } = state;
    return Object.keys(panelData).map(key => {
      const dev = panelData[key];
      return (
        <Grid item lg={2} sm={4} xs={6} key={key}>
          <Paper elevation={10}>
            <ContentWrapperGrid container direction="column" justify="space-between" alignItems="stretch" spacing={0}>
              <HeaderDiv>
                <TitleTypo variant="h4">{DEV_NAME[DEV_TAG.findIndex(tag => tag === key)] || key}</TitleTypo>
                {/* <SubtitleTypo variant="body2">當前電錶值: {dev.dif.toFixed(2)}</SubtitleTypo> */}
              </HeaderDiv>
              <GaugeDiv>
                <SubtitleTypo variant="body2">本日用電</SubtitleTypo>
                <GaugeInfoTypo variant="h4">
                  {(dev.diff || 0).toFixed(2)} <br /> KWH
                </GaugeInfoTypo>
              </GaugeDiv>
            </ContentWrapperGrid>
          </Paper>
        </Grid>
      );
    });
  }
  return (
    <PageWrapper title="本日累積用電量">
      {useMemo(
        () => (
          <LoginValidator requireLogin={true} expectScopes={['menu']}>
            <MainWrapperGrid container justify="space-between" alignItems="stretch" spacing={3}>
              {genGauge()}
              <Grid item xs={12}>
                <Paper elevation={10}>
                  <ChartContentWrapperGrid>
                    <div>
                      <ChartTitleTypo variant="h4">本日每小時用電量變化</ChartTitleTypo>
                      <ChartSubtitleTypo variant="h5">
                        資料區間:&nbsp;{fmtLocalDate('YYYY/MM/DD', new Date())}&nbsp;
                        {fmtLocalDate('HH:mm', new Date().setHours(0, 0, 0, 0))}
                        &nbsp;至&nbsp;
                        {fmtLocalDate('HH:mm', new Date())}
                      </ChartSubtitleTypo>
                    </div>
                    <DashBoardStackedBarChart hcData={state.hcData} />
                  </ChartContentWrapperGrid>
                </Paper>
              </Grid>
            </MainWrapperGrid>
          </LoginValidator>
        ),
        [state],
      )}
    </PageWrapper>
  );
});

const MainWrapperGrid = styled(Grid)`
  && {
    margin-top: 0;
  }
`;

const ContentWrapperGrid = styled(Grid)`
  && {
    height: 100%;
    background-color: #212121;
    color: #666;
    text-align: center;
    border-radius: 3px;
  }
`;

const ChartContentWrapperGrid = styled(Grid)`
  && {
    padding: 1rem;
    height: 100%;
    background-color: #212121;
    border-radius: 3px;
  }
`;

const TitleTypo = styled(Typography)`
  && {
    color: #1de9b6;
    font-weight: 700;
    margin: 0;
    background-color: #212121;
  }
`;

const SubtitleTypo = styled(Typography)`
  && {
    width: 100%;
    color: #666;
    font-weight: 700;
    margin-top: 6px;
  }
`;

const ChartTitleTypo = styled(Typography)`
  && {
    display: block;
    color: #1de9b6;
    font-weight: 700;
    text-align: center;
    margin: 0;

    @media ${screenSize.md} {
      display: inline;
      text-align: left;
    }
  }
`;

const ChartSubtitleTypo = styled(Typography)`
  && {
    display: block;
    color: #ff7043;
    font-weight: 700;
    text-align: center;
    margin-right: 1.5rem;

    @media ${screenSize.md} {
      display: inline;
      float: right;
      text-align: right;
    }
  }
`;

const HeaderDiv = styled.div`
  margin-top: 1rem;
`;

const GaugeDiv = styled.div`
  margin: 1rem 0;
`;

const GaugeInfoTypo = styled(Typography)`
  && {
    color: #ff7043;
    font-weight: 600;
    margin-top: 0;
  }
`;
