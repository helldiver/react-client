import React from 'react';

import { default as MuiList, ListProps } from '@material-ui/core/List';
import { default as MuiListItem, ListItemProps } from '@material-ui/core/ListItem';
import { default as MuiCollapse, CollapseProps } from '@material-ui/core/Collapse';
import { default as MuiListItemText, ListItemTextProps } from '@material-ui/core/ListItemText';

export const List = (props: ListProps) => (
  <MuiList component="nav" {...props}>
    {props.children}
  </MuiList>
);

export const ListItem = (props: ListItemProps) => <MuiListItem {...props}>{props.children}</MuiListItem>;

export const Collapse = (props: CollapseProps) => <MuiCollapse {...props}>{props.children}</MuiCollapse>;

export const ListItemText = (props: ListItemTextProps) => <MuiListItemText {...props}>{props.children}</MuiListItemText>;
