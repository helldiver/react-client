import { useReducer } from 'react';
import { combineReducer } from '../comm';
import { memberActionTypes } from './actions';
import { IMemberState, appInitState } from './state';
import createPaginationReducer from '../createPaginationReducer';

const MemberReducers = combineReducer({
  ...createPaginationReducer<IMemberState>({
    list: memberActionTypes.listMember,
    listSuccess: memberActionTypes.listSuccessMember,
    listFail: memberActionTypes.listFailMember,
    update: memberActionTypes.updateMember,
    remove: memberActionTypes.removeMember,
  }),
});

export function useMemberReducer() {
  return useReducer(MemberReducers, appInitState);
}
