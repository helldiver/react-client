import React from 'react';

import { IReactComProps } from '../utils/types';
import { IconProps } from '@material-ui/core/Icon';

import { default as MuiExpandLess } from '@material-ui/icons/ExpandLess';
import { default as MuiExpandMore } from '@material-ui/icons/ExpandMore';
import { default as MuiIcon } from '@material-ui/core/Icon';

interface IIconProps extends IReactComProps, IconProps {}

export const ExpandLess = () => <MuiExpandLess />;
export const ExpandMore = () => <MuiExpandMore />;
export const Icon = (props: IIconProps) => <MuiIcon {...props}>{props.children}</MuiIcon>;
