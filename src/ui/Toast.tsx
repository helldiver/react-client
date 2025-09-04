import React from 'react';
import Slide from '@material-ui/core/Slide';
import Snackbar from '@material-ui/core/Snackbar';
import CloseIcon from '@material-ui/icons/Close';
import IconButton from '@material-ui/core/IconButton';
import SnackbarContent from '@material-ui/core/SnackbarContent';

import { IStyle } from '../components/types';
import { IReactComProps } from '../utils/types';
import { BLUE, RED, ORANGE, GREEN } from '../comm/color';
import useAppCtx from '../store/application/context';
import { appActionTypes } from '../store/application/actions';

const ANCHOR_ORIGIN = { vertical: 'top', horizontal: 'right' };

export enum ToastType {
  info = 'info',
  error = 'error',
  warning = 'warning',
  success = 'success',
}

const styles: IStyle = {
  [ToastType.info]: {
    backgroundColor: BLUE,
  },
  [ToastType.error]: {
    backgroundColor: RED,
  },
  [ToastType.warning]: {
    backgroundColor: ORANGE,
  },
  [ToastType.success]: {
    backgroundColor: GREEN,
  },
  general: {
    position: 'absolute',
    maxWidth: 400,
    right: 0,
    top: 0,
    margin: '12px 12px 0 0',
    borderRadius: 4,
  },
};

interface IToastProps extends IReactComProps {
  id: string;
  type?: ToastType;
  open: boolean;
  message: string;
  autoHideDuration?: number;
}

export const Toast = (props: IToastProps) => {
  const toastId = props.id;
  const [, updateApp] = useAppCtx();

  const handleClose = () => updateApp({ type: appActionTypes.popToast, payload: { toastId } });

  return (
    <Snackbar
      open={props.open}
      TransitionComponent={props => <Slide {...props} direction="left" />}
      autoHideDuration={props.autoHideDuration}
      anchorOrigin={ANCHOR_ORIGIN as any}
      onClose={(e, reason: string) => {
        if (reason === 'clickaway') {
          return;
        }
        handleClose();
      }}>
      <SnackbarContent
        style={{
          ...styles.general,
          ...styles[props.type || ToastType.info],
        }}
        message={props.message.split('\n').map((s, i) => (
          <div key={i}>{s}</div>
        ))}
        action={[
          <IconButton key="close" aria-label="Close" color="inherit" onClick={handleClose}>
            <CloseIcon />
          </IconButton>,
        ]}
      />
    </Snackbar>
  );
};
