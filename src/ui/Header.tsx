import React from 'react';
import Typography from '@material-ui/core/Typography';
import { IReactComProps } from '../utils/types';

export const Header = ({ children }: IReactComProps) => (
  <Typography component="div" variant="h4" gutterBottom>
    {children}
  </Typography>
);
