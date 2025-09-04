import { useReducer } from 'react';
import { combineReducer } from '../comm';
import { deviceInfoActionTypes } from './actions';
import { IDeviceInfoState, appInitState } from './state';
import createPaginationReducer from '../createPaginationReducer';

const DeviceInfoReducers = combineReducer({
  ...createPaginationReducer<IDeviceInfoState>({
    list: deviceInfoActionTypes.listDeviceInfo,
    listSuccess: deviceInfoActionTypes.listSuccessDeviceInfo,
    listFail: deviceInfoActionTypes.listFailDeviceInfo,
    update: deviceInfoActionTypes.updateDeviceInfo,
    remove: deviceInfoActionTypes.removeDeviceInfo,
  }),
});

export function useDeviceInfoReducer() {
  return useReducer(DeviceInfoReducers, appInitState);
}
