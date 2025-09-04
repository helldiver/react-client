import React, { useEffect } from 'react';
import { IReactComProps } from '../utils/types';
import { RouteComponentProps, Link } from '@reach/router';

import useAppCtx, { useToast } from '../store/application/context';
import { fetchMenuList, fetchMe } from '../store/application/actions';
import { Scope } from '../interface/Member';
import { ToastType } from '../ui/Toast';
import { Button } from '../ui/Button';
import styled from 'styled-components';

const LOGIN_PAGE = '/login';

interface ILoginValidatorProps extends IReactComProps, RouteComponentProps {
  requireLogin: boolean;
  expectScopes: Scope[];
  denyInfoEle?: JSX.Element;
}

function validPermission(required: Scope[], userScopes: Scope[]): boolean {
  if (!userScopes) {
    return false;
  }

  for (const r of required) {
    if (userScopes.indexOf(r) === -1) {
      return false;
    }
  }
  return true;
}

function DefaulDenyInfo() {
  return <div>缺少對應權限使用此功能</div>;
}

export function LoginValidator(props: ILoginValidatorProps) {
  const { requireLogin = true, expectScopes = [] } = props;
  const isLoginPage = LOGIN_PAGE === window.location.pathname;
  const appCtx = useAppCtx();
  const pushToast = useToast();
  const [app] = appCtx;
  const userId = app.user && app.user.id;
  const userScopes = app.user ? app.user.scopes : [];

  if (!userId) {
    fetchMe(appCtx);
  }

  useEffect(() => {
    fetchMenuList(appCtx);
  }, [userId]);

  if (!isLoginPage && requireLogin && !userId) {
    return (
      <Wrapper>
        <Link to="/login">
          <Button color="secondary">請先登入</Button>
        </Link>
      </Wrapper>
    );
  }

  const permission = requireLogin ? validPermission(expectScopes, userScopes) : true;

  if (!isLoginPage && !permission) {
    pushToast('權限不足', ToastType.error);
  }

  return <>{permission ? props.children : props.denyInfoEle || DefaulDenyInfo()}</>;
}

const Wrapper = styled.div`
  margin-left: 50%;
  margin-top: 40vh;
`;
