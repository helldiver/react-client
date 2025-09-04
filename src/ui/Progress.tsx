import React from 'react';

import { default as MuiCircularProgress, CircularProgressProps } from '@material-ui/core/CircularProgress';

export const CircularProgress = (props: CircularProgressProps) => {
  return <MuiCircularProgress {...props} />;
};
