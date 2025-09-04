import React, { useEffect } from 'react';
import { RouteComponentProps } from '@reach/router';

import { BasicWrapper } from '../components/BasicWrapper';
import useAppCtx, { useToast } from '../store/application/context';
import { logout } from '../store/application/actions';
import { ToastType } from '../ui/Toast';

interface ILoginPageProps extends RouteComponentProps {}

export function LogoutPage(props: ILoginPageProps) {
  const appCtx = useAppCtx();
  const pushToast = useToast();

  const handleLogout = async () => {
    try {
      logout(appCtx);
    } catch (err) {
      pushToast('登出失敗', ToastType.error);
      console.error(err);
    }
  };

  useEffect(() => {
    handleLogout();
    props.navigate && props.navigate(`/login`, { replace: true });
  });

  return <BasicWrapper title="登出" />;
}
