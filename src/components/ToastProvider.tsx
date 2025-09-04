import React from 'react';
import styled from 'styled-components';
import { Toast } from '../ui/Toast';
import { IReactComProps } from '../utils/types';
import useAppCtx from '../store/application/context';

export function ToastProvider(props: IReactComProps) {
  const [{ toast }] = useAppCtx();

  return (
    <>
      <ToastPosiWrapper>
        {toast.map((t, i) => (
          <Toast key={i} {...t} />
        ))}
      </ToastPosiWrapper>
      {props.children}
    </>
  );
}

const ToastPosiWrapper = styled.div`
  position: fixed;
  z-index: 9999;
  top: 0;
  right: 0;
  background-color: red;
`;
