import React, { useCallback } from 'react';

import MenuIcon from '@material-ui/icons/Menu';

import { IStyle } from './types';
import { AppBar } from '../ui/AppBar';
import { IconButton } from '../ui/Button';

import useAppCtx from '../store/application/context';
import { appActionTypes } from '../store/application/actions';
import { IReactComProps } from '../utils/types';

const styles: IStyle = {
  menuButton: {
    color: 'white',
    marginLeft: -18,
    marginRight: 10,
  },
  appBarTitle: {
    fontFamily: '微軟正黑體',
    fontSize: '1.5rem',
    fontWeight: 600,
  },
};

interface ITopBar extends IReactComProps {
  title: string;
}

export const TopBar = ({ title, children }: ITopBar) => {
  const [, dispatchApp] = useAppCtx();
  const toggleMenu = useCallback(() => dispatchApp({ type: appActionTypes.toggleMenu }), []);

  return (
    <AppBar>
      <IconButton style={styles.menuButton} onClick={toggleMenu}>
        <MenuIcon />
      </IconButton>
      <div style={styles.appBarTitle}>{title}</div>
      {children}
    </AppBar>
  );
};
