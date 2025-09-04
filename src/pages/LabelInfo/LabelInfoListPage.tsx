import React, { useEffect } from 'react';
import { RouteComponentProps } from '@reach/router';
import { PageWrapper } from '../../components/PageWrapper';
import { LabelInfoList } from '../../components/List/LabelInfoList';
import { IReactComProps } from '../../utils/types';
import useLabelInfoCtx from '../../store/labelInfo/context';
import { fetchLabelInfos, genLabelInfoPageKey } from '../../store/labelInfo/actions';
import { getPageByKey } from '../../store/pagination';
import { LoginValidator } from '../../components/LoginValidator';

interface ILabelInfoListPageProps extends IReactComProps, RouteComponentProps {}

export const LabelInfoListPage = (props: ILabelInfoListPageProps) => {
  const pageKey = genLabelInfoPageKey();
  const labelInfoCtx = useLabelInfoCtx();
  const [labelInfoState] = labelInfoCtx;
  const labelInfos = getPageByKey(labelInfoState.pagination, pageKey);

  useEffect(() => {
    fetchLabelInfos(labelInfoCtx);
  }, [pageKey]);

  return (
    <PageWrapper
      title="標籤定義*"
      topBarRightBtn={{
        to: '/admin/labelInfo/new',
        text: '新增標籤定義',
      }}>
      <LoginValidator requireLogin={true} expectScopes={['labelInfo', 'labelInfo:admin']}>
        <LabelInfoList labelInfos={labelInfos} />
      </LoginValidator>
    </PageWrapper>
  );
};
