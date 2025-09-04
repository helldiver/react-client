import React from 'react';
import styled from 'styled-components';

import { IReactComProps } from '../utils/types';
import { RouteComponentProps } from '@reach/router';

interface IPageWrapperProps extends IReactComProps, RouteComponentProps {
  title: string;
  topBarRightBtn?: {
    to: string;
    text: string;
  };
}

export function BasicWrapper(props: IPageWrapperProps) {
  return <ContentWrapper>{props.children}</ContentWrapper>;
}

const ContentWrapper = styled.div`
  padding: 8px;
`;
