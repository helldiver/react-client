import React from 'react';
import MuiCircularProgress from '@material-ui/core/CircularProgress';
import { IStyle } from '../components/types';

const style: IStyle = {
  fixed: {
    position: 'fixed',
    left: '50%',
    top: '45%',
    zIndex: 101,
  },
};

export const LoadingAnimation = (props: any) => {
  return (
    <div style={style.fixed} {...props}>
      <MuiCircularProgress />
    </div>
  );
};
