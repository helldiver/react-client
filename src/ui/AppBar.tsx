import React from 'react';
import styled from 'styled-components';
import MuiAppbar from '@material-ui/core/AppBar';
import MuiToolbar from '@material-ui/core/Toolbar';

import { IReactComProps } from '../utils/types';

export const AppBar = ({ children }: IReactComProps) => {
  return (
    <Wrapper>
      <MuiAppbar position="static">
        <MuiToolbar variant="dense">{children}</MuiToolbar>
      </MuiAppbar>
    </Wrapper>
  );
};

const Wrapper = styled.div`
  position: fixed;
  width: 100%;
  height: 52px;
  top: 0;
  left: 0;
  z-index: 99;
`;
