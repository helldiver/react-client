import React, { useEffect } from 'react';
import { RouteComponentProps } from '@reach/router';
import { PageWrapper } from '../../components/PageWrapper';
import { LabelList } from '../../components/List/SpaceList';
import { IReactComProps } from '../../utils/types';
import useLabelCtx from '../../store/label/context';
import { getPageByKey } from '../../store/pagination';
import { fetchLabels, genLabelPageKey } from '../../store/label/actions';
import { LabelType } from '../../interface/Label';
import { LoginValidator } from '../../components/LoginValidator';

interface ISpaceListPageProps extends IReactComProps, RouteComponentProps {}

const pageKey = genLabelPageKey();

export const SpaceListPage = React.memo(
  (props: ISpaceListPageProps) => {
    const labelCtx = useLabelCtx();
    const [labelState] = labelCtx;

    useEffect(() => {
      fetchLabels(labelCtx, LabelType.space);
    }, [pageKey]);

    const labelList = getPageByKey(labelState.pagination, pageKey);

    return (
      <PageWrapper
        title="空間列表"
        topBarRightBtn={{
          to: '/admin/space/new',
          text: '新增空間',
        }}>
        <LoginValidator requireLogin={true} expectScopes={['label', 'label:admin']}>
          <LabelList labelList={labelList} />
        </LoginValidator>
      </PageWrapper>
    );
  },
  () => true,
);
