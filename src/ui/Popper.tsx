import React from 'react';

import { default as MUIPopper, PopperProps } from '@material-ui/core/Popper';

export const Popper = (props: PopperProps) => <MUIPopper {...props}>{props.children}</MUIPopper>;
