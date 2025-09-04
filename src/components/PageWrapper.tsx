import React, { useEffect } from 'react';
import styled from 'styled-components';
import { Link } from '@reach/router';
import { IReactComProps } from '../utils/types';
import { RouteComponentProps } from '@reach/router';

import { Container } from '../ui/layout/Container';
import { TopBar } from './TopBar';
import { SideBar } from './SideBar/SideBar';
import { SideBarMenu } from './SideBar/SideBarMenu';

import useAppCtx from '../store/application/context';
import { fetchMenuList } from '../store/application/actions';

interface IPageWrapperProps extends IReactComProps, RouteComponentProps {
  title: string;
  topBarRightBtn?: {
    to: string;
    text: string;
  };
}

export function PageWrapper(props: IPageWrapperProps) {
  const { topBarRightBtn } = props;
  const appCtx = useAppCtx();
  const [app] = appCtx;
  const userId = app.user && app.user.id;
  useEffect(() => fetchMenuList(appCtx), [userId]);

  return (
    <>
      <TopBar title={props.title}>
        {topBarRightBtn && (
          <TopbarRightBtn>
            <Link style={{ color: 'white' }} to={topBarRightBtn.to}>
              {topBarRightBtn.text}
            </Link>
          </TopbarRightBtn>
        )}
      </TopBar>
      <SideBar>
        <SideBarMenu menu={app.menu.items.payload} />
      </SideBar>
      <ContainerWrapper>
        <Container>{props.children}</Container>
      </ContainerWrapper>
    </>
  );
}

const ContainerWrapper = styled.div`
  padding: 52px 0 0 0;
`;

const TopbarRightBtn = styled.div`
  margin-left: auto;
  font-size: 14px;
  font-family: 'Roboto', 'Helvetica', 'Arial', sans-serif;
`;
