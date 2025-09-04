import React from 'react';
import createHashSource from 'hash-source';

import { Router, createHistory, LocationProvider } from '@reach/router';
import { hot } from 'react-hot-loader/root';
import { HWThemeProvider } from './ui/ThemeProvider';
import { CssBaseline } from './ui/CssBaseline';
import { CombineProviders, ICtxProviderInitor } from './components/CombineProviders';

// pages
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { LogoutPage } from './pages/LogoutPage';
import { AboutSys } from './pages/AboutSys';
import { DeviceNewPage } from './pages/Device/DeviceNewPage';
import { DeviceEditPage } from './pages/Device/DeviceEditPage';
import { DeviceListPage } from './pages/Device/DeviceListPage';
import { SpaceNewPage } from './pages/Space/SpaceNewPage';
import { SpaceEditPage } from './pages/Space/SpaceEditPage';
import { SpaceListPage } from './pages/Space/SpaceListPage';
import { MemberNewPage } from './pages/Member/MemberNewPage';
import { MemberListPage } from './pages/Member/MemberListPage';
import { MemberEditPage } from './pages/Member/MemberEditPage';
import { DeviceInfoNewPage } from './pages/DeviceInfo/DeviceInfoNewPage';
import { DeviceInfoEditPage } from './pages/DeviceInfo/DeviceInfoEditPage';
import { DeviceInfoListPage } from './pages/DeviceInfo/DeviceInfoListPage';
import { LabelInfoNewPage } from './pages/LabelInfo/LabelInfoNewPage';
import { LabelInfoEditPage } from './pages/LabelInfo/LabelInfoEditPage';
import { LabelInfoListPage } from './pages/LabelInfo/LabelInfoListPage';
import { MainMeterReportPage } from './pages/Report/MainMeterReportPage';
import { MaintMeterReportPage } from './pages/Report/MaintMeterReportPage';
import { MeterReportPage } from './pages/Report/MeterReportPage';
import { SpaceReportPage } from './pages/Report/SpaceReportPage';

// context
import { AppCtx } from './store/application/context';
import { LabelCtx } from './store/label/context';
import { DeviceCtx } from './store/device/context';
import { LabelInfoCtx } from './store/labelInfo/context';
import { DeviceInfoCtx } from './store/deviceInfo/context';
import { ReportCtx } from './store/report/context';
// reducer
import { MemberCtx } from './store/member/context';
import { useAppReducer } from './store/application/reducer';
import { useLabelReducer } from './store/label/reducer';
import { useDeviceReducer } from './store/device/reducer';
import { useMemberReducer } from './store/member/reducer';
import { useLabelInfoReducer } from './store/labelInfo/reducer';
import { useDeviceInfoReducer } from './store/deviceInfo/reducer';
import { useReportReducer } from './store/report/reducer';

import { ToastProvider } from './components/ToastProvider';

let source = createHashSource();
let history = createHistory(source);

function App() {
  const providers: ICtxProviderInitor[] = [
    { ctx: AppCtx, val: useAppReducer() },
    { ctx: LabelCtx, val: useLabelReducer() },
    { ctx: MemberCtx, val: useMemberReducer() },
    { ctx: LabelInfoCtx, val: useLabelInfoReducer() },
    { ctx: DeviceCtx, val: useDeviceReducer() },
    { ctx: DeviceInfoCtx, val: useDeviceInfoReducer() },
    { ctx: ReportCtx, val: useReportReducer() },
  ];

  return (
    <HWThemeProvider>
      <CssBaseline>
        <CombineProviders providers={providers}>
          <ToastProvider>
            <LocationProvider history={history}>
              <Router>
                <LoginPage path="/login" />
                <LogoutPage path="/logout" />

                <HomePage path="/" />
                <AboutSys path="/page/about" />

                <MainMeterReportPage path="/reports/main-meter" />
                <MaintMeterReportPage path="/reports/maintenance-meter" />
                <MeterReportPage path="/reports/meter" />
                <SpaceReportPage path="/reports/space" />

                <DeviceNewPage path="/admin/device/new" />
                <DeviceEditPage path="/admin/device/:id" />
                <DeviceListPage path="/admin/device" />

                <DeviceInfoNewPage path="/admin/deviceInfo/new" />
                <DeviceInfoEditPage path="/admin/deviceInfo/:id" />
                <DeviceInfoListPage path="/admin/deviceInfo" />

                <SpaceNewPage path="/admin/space/new" />
                <SpaceEditPage path="/admin/space/:id" />
                <SpaceListPage path="/admin/space" />

                <LabelInfoNewPage path="/admin/labelInfo/new" />
                <LabelInfoEditPage path="/admin/labelInfo/:id" />
                <LabelInfoListPage path="/admin/labelInfo" />

                <MemberNewPage path="/admin/member/new" />
                <MemberEditPage path="/admin/member/:id" />
                <MemberListPage path="/admin/member" />
              </Router>
            </LocationProvider>
          </ToastProvider>
        </CombineProviders>
      </CssBaseline>
    </HWThemeProvider>
  );
}

export default hot(App);
