import React, { useState } from 'react';
import { Link } from '@reach/router';

import styled from 'styled-components';

import { List, ListItem, Collapse } from '../../ui/List';
import { ExpandLess, ExpandMore, Icon } from '../../ui/Icons';
import { IMenuItem } from '../../interface/Applications';
import useAppCtx from '../../store/application/context';
import { appActionTypes } from '../../store/application/actions';

const { MENU } = require('../../testData/menu');

interface ISideBarMenuProps {
  menu: IMenuItem[];
}

export const SideBarMenu = ({ menu }: ISideBarMenuProps) => {
  const [, updateApp] = useAppCtx();

  return (
    <>
      <MenuHeader>
        <Link to="/" onClick={() => updateApp({ type: appActionTypes.toggleMenu })} style={{ width: '100%', textAlign: 'center' }}>
          <TitleText>ITRI EMS</TitleText>
        </Link>
      </MenuHeader>
      <List>{MENU.map(renderListItem)}</List>
    </>
  );
};

function renderListItem(item: IMenuItem, i: number): JSX.Element {
  const [menuState, toggleMenu] = useState(false);
  const [, updateApp] = useAppCtx();

  if (item.submenu && item.submenu.length) {
    return (
      <div key={i}>
        <StyledListItem button style={{ position: 'relative' }} onClick={() => toggleMenu(!menuState)}>
          <Icon fontSize="small">{item.icon}</Icon>
          <LinkText>{item.text}</LinkText>
          <ExpandIcon>{menuState ? <ExpandLess /> : <ExpandMore />}</ExpandIcon>
        </StyledListItem>
        <Collapse in={menuState} timeout="auto" unmountOnExit>
          <List style={{ color: 'white' }}>{item.submenu.map(renderListItem)}</List>
        </Collapse>
      </div>
    );
  }

  return (
    <Link key={i} style={{ color: 'white' }} to={item.target} onClick={() => updateApp({ type: appActionTypes.toggleMenu })}>
      <StyledListItem button>
        <Icon fontSize="small">{item.icon}</Icon>
        <LinkText>{item.text}</LinkText>
      </StyledListItem>
    </Link>
  );
}

const MenuHeader = styled.div`
  height: 52px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #191919;
  font-weight: 800;
`;

const StyledListItem = styled(ListItem)`
  && {
    &:hover {
      background-color: rgba(84, 209, 178, 0.1);
      border: 1px solid rgb(84, 209, 178);
      border-radius: 3px;
      color: #53b49d;
    }
  }
`;

const TitleText = styled.span`
  color: #fff;
  padding: 0.25rem 0;
  font-size: 1.7rem;
  &&:hover {
    color: #53b49d;
  }
`;

const LinkText = styled.span`
  margin-left: 1rem;
  padding: 0.25rem 0;
  font-size: 1.7em;
  font-weight: 700;
`;

const ExpandIcon = styled.div`
  position: absolute;
  top: 50%;
  right: 8px;
  transform: translate(0, -40%);
`;
