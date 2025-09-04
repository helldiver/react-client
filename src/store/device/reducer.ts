import { useReducer } from 'react';
import { combineReducer } from '../comm';
import { deviceActionTypes } from './actions';
import { IDeviceState, appInitState } from './state';
import createPaginationReducer from '../createPaginationReducer';

const DeviceReducers = combineReducer({
  ...createPaginationReducer<IDeviceState>({
    list: deviceActionTypes.listDevice,
    listSuccess: deviceActionTypes.listSuccessDevice,
    listFail: deviceActionTypes.listFailDevice,
    update: deviceActionTypes.updateDevice,
    remove: deviceActionTypes.removeDevice,
  }),
});

export function useDeviceReducer() {
  return useReducer(DeviceReducers, appInitState);
}
