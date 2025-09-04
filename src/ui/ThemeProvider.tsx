import React from 'react';
import { MuiThemeProvider, createMuiTheme, responsiveFontSizes } from '@material-ui/core/styles';
import { IReactComProps } from '../utils/types';

const HwTheme = createMuiTheme({
  palette: {
    type: 'dark',
    background: {
      default: '#353535',
    },
    primary: {
      main: '#191919',
    },
    secondary: {
      main: '#d63232',
    },
  },
  typography: {
    fontSize: 16,
    fontFamily: [
      '微軟正黑體',
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
      '"Apple Color Emoji"',
      '"Segoe UI Emoji"',
      '"Segoe UI Symbol"',
    ].join(','),
  },
});

const RWDFont = responsiveFontSizes(HwTheme);

export const HWThemeProvider = ({ children }: IReactComProps) => <MuiThemeProvider theme={RWDFont}>{children}</MuiThemeProvider>;
