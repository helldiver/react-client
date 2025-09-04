import React from 'react';

import { default as MUIPopover, PopoverProps } from '@material-ui/core/Popover';

export const Popover = (props: PopoverProps) => <MUIPopover {...props}>{props.children} </MUIPopover>;
