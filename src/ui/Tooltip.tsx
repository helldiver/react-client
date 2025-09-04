import React from 'react';

import { default as MuiTooltip, TooltipProps } from '@material-ui/core/Tooltip';

export const Tooltip = ({ title, ...props }: TooltipProps) => {
  return (
    <MuiTooltip title={title} {...props}>
      {props.children}
    </MuiTooltip>
  );
};
