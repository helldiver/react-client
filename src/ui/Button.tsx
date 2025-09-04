import React, { useState } from 'react';
import styled from 'styled-components';

import { default as MUIButton, ButtonProps } from '@material-ui/core/Button';
import { default as MUIIconButton, IconButtonProps } from '@material-ui/core/IconButton';
import { default as MuiCircularProgress } from '@material-ui/core/CircularProgress';
import { Popper } from './Popper';
import { Paper } from './Paper';
import { Typography } from './Typography';

const delay = (ms: number) => new Promise(r => setTimeout(r, ms));

export const Button = (props: ButtonProps) => (
  <MUIButton variant="contained" color="primary" {...props}>
    {props.children}
  </MUIButton>
);

interface IAsyncBtnProps extends ButtonProps {
  isBusy?: boolean;
}

interface IAsyncBtnState {
  loadingState?: boolean;
}

export class AsyncButton extends React.Component<IAsyncBtnProps, IAsyncBtnState> {
  constructor(props: IAsyncBtnProps) {
    super(props);
    this.state = {
      loadingState: props.isBusy,
    };
  }

  componentWillReceiveProps(nextProps: any) {
    if (this.props.isBusy !== nextProps.isBusy) {
      this.setState({ loadingState: nextProps.isBusy });
    }
  }

  public render() {
    const { loadingState } = this.state;
    const { isBusy, ...props } = this.props;

    return (
      <MUIButton color="primary" variant="contained" onClick={this.handleClick} {...props}>
        {loadingState ? <MuiCircularProgress size={24} color="inherit" /> : this.props.children}
      </MUIButton>
    );
  }

  private handleClick = async (clickProps: any) => {
    const { onClick } = this.props;

    if (this.state.loadingState) {
      return;
    }

    await this.setState({ loadingState: true });

    if (typeof onClick === 'function') {
      await onClick(clickProps);
    }
    await delay(800);
    await this.setState({ loadingState: false });
  };
}

export const IconButton = (props: IconButtonProps) => (
  <MUIIconButton aria-label="Menu" {...props}>
    {props.children}
  </MUIIconButton>
);

interface IPopoverButton extends IconButtonProps {
  label?: any;
}

export const PopoverButton = (props: IPopoverButton) => {
  const { label } = props;
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);

  function handleMove(event: React.MouseEvent<HTMLButtonElement, MouseEvent>) {
    // event.stopPropagation();
    if (anchorEl !== event.currentTarget) {
      setAnchorEl(event.currentTarget);
    }
  }
  function handleOut(event: React.MouseEvent<HTMLButtonElement, MouseEvent>) {
    // event.stopPropagation();
    if (anchorEl !== null) {
      setAnchorEl(null);
    }
  }

  const open = Boolean(anchorEl);
  const id = open ? 'simple-popover' : undefined;
  return (
    <>
      <StyledBtn onMouseMoveCapture={handleMove} onMouseLeave={handleOut} {...props}>
        {props.children}
      </StyledBtn>
      <StyledPopper id={id} open={open} anchorEl={anchorEl} placement="bottom">
        <StyledPaper>
          <StyleTypography>{label}</StyleTypography>
        </StyledPaper>
      </StyledPopper>
    </>
  );
};

const StyledBtn = styled(IconButton)`
  &:hover {
    color: #2196f3;
  }
`;
const StyleTypography = styled(Typography)`
  && {
    font-size: 0.5rem;
  }
`;
const StyledPopper = styled(Popper)`
  && {
    margin-top: 14px;
    margin-left: 18px;
    z-index: 9999;
  }
`;
const StyledPaper = styled(Paper)`
  && {
    padding: 3px 6px;
    background-color: rgba(255, 255, 255, 0.2);
  }
`;
