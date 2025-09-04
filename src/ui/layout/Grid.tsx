import React from 'react';
import MuiGrid from '@material-ui/core/Grid';

import { GridProps } from '@material-ui/core/Grid';
import { IReactComProps } from '../../utils/types';

interface IContainerProps extends IReactComProps, GridProps {}

export const Grid = (props: IContainerProps) => {
  return <MuiGrid {...props}>{props.children}</MuiGrid>;
};
