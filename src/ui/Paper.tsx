import React from 'react';

import { default as MUIPaper, PaperProps } from '@material-ui/core/Paper';

interface IPaperProps extends PaperProps {}

export const Paper = (props: IPaperProps) => <MUIPaper {...props}>{props.children}</MUIPaper>;
