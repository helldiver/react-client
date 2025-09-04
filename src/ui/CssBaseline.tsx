import React from 'react';
import { default as MuiCssBaseline, CssBaselineProps } from '@material-ui/core/CssBaseline';
import { makeStyles } from '@material-ui/styles';

const useStyles = makeStyles({
  '@global': {
    '*::-webkit-scrollbar': {
      width: '0.4em',
    },
    '*::-webkit-scrollbar-track': {
      '-webkit-box-shadow': 'inset 0 0 6px rgba(0,0,0,0.00)',
    },
    '*::-webkit-scrollbar-thumb': {
      backgroundColor: 'rgba(0,0,0,.1)',
      outline: '1px solid slategrey',
    },
  },
});

export function CssBaseline(props: CssBaselineProps) {
  useStyles();

  return (
    <>
      <MuiCssBaseline>{props.children}</MuiCssBaseline>
    </>
  );
}
