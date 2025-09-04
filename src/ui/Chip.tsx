import React from 'react';

import { default as MUIChip, ChipProps } from '@material-ui/core/Chip';

export const Chip = ({ children, ...props }: ChipProps) => <MUIChip label={children} {...props} />;
