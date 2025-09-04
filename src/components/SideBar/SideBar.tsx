import React from 'react';

import styled from 'styled-components';

import useAppCtx from '../../store/application/context';
import { appActionTypes } from '../../store/application/actions';
import { IReactComProps } from '../../utils/types';

interface ISideBarProps extends IReactComProps {
  width?: number;
}

const DEFAULT_WIDTH = 240;

export const SideBar = ({ children, width = DEFAULT_WIDTH }: ISideBarProps) => {
  const [app, upateAppCtx] = useAppCtx();
  const isOpen = app.menu.status === 'on';

  return (
    <>
      <Mask isOpen={isOpen} onClick={() => upateAppCtx({ type: appActionTypes.toggleMenu })} />
      <Menu isOpen={isOpen} width={width}>
        {children}
      </Menu>
    </>
  );
};

interface IMenuProps {
  isOpen: boolean;
  width: number;
}

const Menu = styled.div<IMenuProps>`
  position: fixed;
  height: 100%;
  width: ${({ width }) => width}px;
  top: 0;
  left: ${({ isOpen, width }) => (isOpen ? 0 : -(width + 10))}px;
  transition: left 0.2s ease-out;
  background-color: #353535;
  z-index: 9999;
  font-family: '微軟正黑體', 'Roboto', 'Helvetica', 'Arial', sans-serif;
`;

const Mask = styled.div<{ isOpen: boolean }>`
  display: ${({ isOpen }) => (isOpen ? 'block' : 'none')};
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: gray;
  opacity: 0.4;
  z-index: 9000;
`;
