import React from 'react';
import styled from 'styled-components';
import { RouteComponentProps } from '@reach/router';

import { PageWrapper } from '../components/PageWrapper';
import { LoginValidator } from '../components/LoginValidator';
import { Grid } from '../ui/layout/Grid';

export const AboutSys = (props: RouteComponentProps) => {
  return (
    <PageWrapper title="關於系統">
      <LoginValidator requireLogin={false} expectScopes={[]}>
        <BackgroundGrid>
          <ContentGrid container justify="center">
            <BannerGrid container item xs={12}>
              <Grid item xs={12} md={12}>
                <img src={require('../images/ITRI_v1_logo.png')} alt="光復院區一館" />
              </Grid>
            </BannerGrid>
          </ContentGrid>
          <FooterGrid item xs={1}>
            <img src={require('../images/HW.png')} alt="柏拓" />
          </FooterGrid>
        </BackgroundGrid>
      </LoginValidator>
    </PageWrapper>
  );
};

const BackgroundGrid = styled(Grid)`
  && {
    position: absolute;
    padding-top: 50px;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    overflow: hidden;
    background-size: cover;
    background-image: url(${require('../images/background.png')});
  }
`;

const ContentGrid = styled(Grid)`
  && {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    padding: 1rem;
    width: auto;
    & img {
      width: 100%;
      height: auto;
    }
  }
`;

const FooterGrid = styled(Grid)`
  && {
    position: absolute;
    bottom: 5%;
    right: 5%;
    width: auto;
    text-align: center;
    & img {
      width: 100%;
      height: auto;
      transform: scale(1.5);
      transfrom-origin: 50% 50%;
    }
  }
`;

const BannerGrid = styled(Grid)`
  && {
    margin: 1rem 0;
  }
`;
