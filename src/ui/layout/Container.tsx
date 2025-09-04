import React from 'react';
import MuiContainer from '@material-ui/core/Container';

import { ContainerProps } from '@material-ui/core/Container';
import { IReactComProps } from '../../utils/types';

interface IContainerProps extends IReactComProps, ContainerProps {}

const DEFAULT_WIDTH = 'xl';

export const Container = ({ children, maxWidth = DEFAULT_WIDTH }: IContainerProps) => {
  return <MuiContainer maxWidth={maxWidth}>{children}</MuiContainer>;
};
