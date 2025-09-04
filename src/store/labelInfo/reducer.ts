import { useReducer } from 'react';
import { combineReducer } from '../comm';
import { labelInfoActionTypes } from './actions';
import { ILabelInfoState, appInitState } from './state';
import createPaginationReducer from '../createPaginationReducer';

const LabelInfoReducers = combineReducer({
  ...createPaginationReducer<ILabelInfoState>({
    list: labelInfoActionTypes.listLabelInfo,
    listSuccess: labelInfoActionTypes.listSuccessLabelInfo,
    listFail: labelInfoActionTypes.listFailLabelInfo,
    update: labelInfoActionTypes.updateLabelInfo,
    remove: labelInfoActionTypes.removeLabelInfo,
  }),
});

export function useLabelInfoReducer() {
  return useReducer(LabelInfoReducers, appInitState);
}
