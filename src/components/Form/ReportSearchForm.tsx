import React, { useState } from 'react';
import styled from 'styled-components';
import { AxiosResponse } from 'axios';
import { createMuiTheme, MuiThemeProvider } from '@material-ui/core/styles';

import { isToday, fmtToStartAndEndDay } from '../../utils/date';
import { useToast, TOAST_NOTIFI_TIMEOUT } from '../../store/application/context';

import { DateField } from '../../ui/DateField';
import { AsyncButton } from '../../ui/Button';
import { ToastType } from '../../ui/Toast';

import { IReportQuery } from '../../interface/Report';

export type toolOption = 'calcAdjDiff';

interface IReportSearchFormProps {
  methods: {
    setDataAndQuery: (e: any, query: IReportQuery) => void;
    setShowAdjVal: (e: boolean) => void;
    customFetchMethod: (from: number, to: number) => AxiosResponse<any>;
  };
  customTool?: toolOption[];
}

const DEFAULT_QUERY: IReportQuery = {
  from: new Date(new Date().setHours(0, 0, 0, 0)),
  to: new Date(),
};

export const ReportSearchForm = ({ methods, customTool = [], ...props }: IReportSearchFormProps) => {
  const { setDataAndQuery, setShowAdjVal, customFetchMethod } = methods;
  const [query, setQuery] = useState<IReportQuery>(DEFAULT_QUERY);
  const [subLoadingState, setSubLoadingState] = useState(false);
  const [adjLoadingState, setAdjLoadingState] = useState(false);
  const [showAdjBtn, setShowAdjBtn] = useState(false);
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
    try {
      const reportData = await customFetchMethod(query.from.getTime(), query.to.getTime());
      setDataAndQuery(reportData.data, query);
      setShowAdjBtn(true);
      setShowAdjVal(false);
      setSubLoadingState(false);
    } catch (err) {
      pushToast('查詢資料失敗', ToastType.error, TOAST_NOTIFI_TIMEOUT);
      setShowAdjVal(false);
      setSubLoadingState(false);
      return;
    }
  }

  const handleSubmit = () => {
    setSubLoadingState(true);
    getReport();
  };

  const handleAdjBtnClick = () => {
    setAdjLoadingState(true);
    setTimeout(() => {
      setShowAdjVal(true);
      setAdjLoadingState(false);
      setShowAdjBtn(false);
    }, 600);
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
      {customTool.includes('calcAdjDiff') && (
        <AsyncButton onClick={handleAdjBtnClick} style={styles.button} isBusy={adjLoadingState} disabled={!showAdjBtn}>
          計算修正值
        </AsyncButton>
      )}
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
        main: '#53B49D',
      },
    },
  } as any);
