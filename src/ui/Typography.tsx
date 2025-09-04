import React from 'react';

import { default as MuiTypography, TypographyProps } from '@material-ui/core/Typography';

export const Typography = (props: TypographyProps) => <MuiTypography {...props}>{props.children}</MuiTypography>;
