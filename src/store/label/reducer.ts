import { useReducer } from 'react';
import { combineReducer } from '../comm';
import { labelActionTypes } from './actions';
import { ILabelState, appInitState } from './state';
import createPaginationReducer from '../createPaginationReducer';

const LabelReducers = combineReducer({
  ...createPaginationReducer<ILabelState>({
    list: labelActionTypes.listLabel,
    listSuccess: labelActionTypes.listSuccessLabel,
    listFail: labelActionTypes.listFailLabel,
    update: labelActionTypes.updateLabel,
    remove: labelActionTypes.removeLabel,
  }),
});

export function useLabelReducer() {
  return useReducer(LabelReducers, appInitState);
}
