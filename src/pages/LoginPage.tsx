import React from 'react';
import { RouteComponentProps } from '@reach/router';

import styled from 'styled-components';
import { BasicWrapper } from '../components/BasicWrapper';
import { LoginForm } from '../components/Form/LoginForm';
import useAppCtx, { useToast } from '../store/application/context';
import { login } from '../store/application/actions';
import { ToastType } from '../ui/Toast';
import { Grid } from '../ui/layout/Grid';

const loginImage = require('../images/ITRI_login.png');

interface ILoginPageProps extends RouteComponentProps {}

const INIT_VAL = {
  username: '',
  password: '',
};

export function LoginPage(props: ILoginPageProps) {
  const appCtx = useAppCtx();
  const pushToast = useToast();

  const handleLogin = async (data: any) => {
    let res;
    try {
      res = await login(appCtx, data);
    } catch (err) {
      console.error(err);
    }

    if (res.status === 200) {
      props.navigate && props.navigate(`/`, { replace: true });
    } else if (res.status === 403) {
      pushToast('帳號或密碼錯誤', ToastType.error);
    } else {
      pushToast('登入失敗', ToastType.error);
    }
  };

  return (
    <BasicWrapper title="登入">
      <Grid container justify="center" alignItems="center" spacing={0} style={{ height: '90vh' }}>
        <Grid item xl={6} lg={8} style={{ boxShadow: '5px 8px 5px 5px black', borderRadius: '0.5rem' }}>
          <Grid container>
            <Grid item lg={6} xs={12}>
              <LeftBlock>
                <div>ITRI</div>
                <div>Energy</div>
                <div>Managment</div>
                <div>System</div>
              </LeftBlock>
            </Grid>
            <Grid item lg={6} xs={12}>
              <RightBlock>
                <LigonBoxTitle>ITRI EMS</LigonBoxTitle>
                <LigonBoxSubtitle>工研院電力管理系統</LigonBoxSubtitle>
                <LoginForm initVal={INIT_VAL} onSubmit={handleLogin} />
              </RightBlock>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </BasicWrapper>
  );
}

const LeftBlock = styled.div`
  background-image: url(${loginImage});
  background-size: cover;
  background-position: center center;
  height: 25rem;
  padding: 1.5rem;
  font-size: 2rem;
  color: white;
  text-shadow: black 0.1rem 0.1rem 0.2rem;
`;

const RightBlock = styled.div`
  height: 25rem;
  padding: 1.5rem;
`;

const LigonBoxTitle = styled.h2`
  margin: 0.5rem 0 0;
  text-align: center;
`;

const LigonBoxSubtitle = styled.h3`
  margin: 0 0 1rem;
  text-align: center;
`;
