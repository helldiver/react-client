import React, { useState } from 'react';
import styled from 'styled-components';
import { createMuiTheme, MuiThemeProvider } from '@material-ui/core/styles';

import { fetchMainMeterPageReport } from '../../utils/ITRI_utils/fetch';
import { isToday, fmtToStartAndEndDay } from '../../utils/date';
import { useToast, TOAST_NOTIFI_TIMEOUT } from '../../store/application/context';

import { DateField } from '../../ui/DateField';
import { AsyncButton } from '../../ui/Button';
import { ToastType } from '../../ui/Toast';

import { IReportQuery } from '../../interface/Report';

interface IReportSearchFormProps {
  setDataAndQuery: (e: any, query: IReportQuery) => void;
  setShowAdjVal: (e: boolean) => void;
}

const DEFAULT_QUERY: IReportQuery = {
  from: new Date(new Date().setHours(0, 0, 0, 0)),
  to: new Date(),
};

export const MainReportSearchForm = ({ setDataAndQuery, setShowAdjVal, ...props }: IReportSearchFormProps) => {
  const [query, setQuery] = useState<IReportQuery>(DEFAULT_QUERY);
  const [subLoadingState, setSubLoadingState] = useState(false);
  const pushToast = useToast();

  const handleTimeChange = (k: string) => (d: Date) => {
    let newQuery = fmtToStartAndEndDay({
      ...query,
      [k]: d,
    });
    if (newQuery.from > newQuery.to) {
      const tempTime = newQuery.from;
      newQuery = fmtToStartAndEndDay({
        from: newQuery.to,
        to: tempTime,
      });
    }
    if (isToday(newQuery.to)) {
      newQuery = {
        ...newQuery,
        to: new Date(),
      };
    }
    setQuery(newQuery);
  };

  async function getReport() {
    const reportData = await fetchMainMeterPageReport(query.from.getTime(), query.to.getTime());
    if (reportData instanceof Error) {
      pushToast('查詢資料失敗', ToastType.error, TOAST_NOTIFI_TIMEOUT);
      setShowAdjVal(false);
      setSubLoadingState(false);
      return;
    }
    setDataAndQuery(reportData.data, query);
    setShowAdjVal(false);
    setSubLoadingState(false);
  }

  const handleSubmit = () => {
    setSubLoadingState(true);
    getReport();
  };

  return (
    <Controllers>
      <MuiThemeProvider theme={getMuiTheme()}>
        <DateField label="起始時間" value={query.from} onChange={handleTimeChange('from')} />
        <DateField label="結束時間" value={query.to} onChange={handleTimeChange('to')} />
      </MuiThemeProvider>
      <AsyncButton onClick={handleSubmit} style={styles.button} isBusy={subLoadingState}>
        查詢
      </AsyncButton>
    </Controllers>
  );
};

const Controllers = styled.div`
  display: flex;
`;

const styles = {
  button: {
    width: '100px',
    height: '55px',
    padding: '12px 10px',
    margin: 'auto 4px',
  },
};

const getMuiTheme = () =>
  createMuiTheme({
    overrides: {
      MuiButton: {
        root: {
          fontSize: 18,
          fontWeight: 600,
        },
      },
    },
    palette: {
      type: 'dark',
      primary: {
        main: '#2196F3',
      },
    },
  } as any);
