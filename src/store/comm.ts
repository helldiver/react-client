import { IRemoteData, IReducerMap, IReducer, IAction } from './types';

export function initRemoteData(initPayload: any): IRemoteData<any> {
  return {
    isLoading: false,
    error: null,
    payload: initPayload,
  };
}

export function combineReducer<State>(map: IReducerMap): IReducer<State> {
  return (state: State, action: IAction) => {
    const reducer = map[action.type];
    if (typeof reducer !== 'function') {
      throw new Error(`unknown action ${action}`);
    }
    return reducer(state, action);
  };
}
