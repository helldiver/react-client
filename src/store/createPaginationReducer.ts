import { IAction } from './types';
import { IPagination, setNewPage, setPageAndSource } from './pagination';
import { assign } from 'lodash';

interface IReducerActionMap {
  list: string;
  listSuccess: string;
  listFail: string;
  update: string;
  remove: string;
}

interface IPaginationReducer<R = any> {
  [key: string]: (state: IStateWithPagination<R>, action: IAction<any>) => IStateWithPagination<R>;
}

interface IStateWithPagination<R = any> {
  pagination: IPagination<R>;
}

function getPagiFromState(state: IStateWithPagination): IPagination {
  const pagi = state.pagination;
  if (!pagi) {
    throw new Error('pagination not found');
  }
  return pagi;
}

function renderNewState(state: any, pagi: IPagination) {
  return assign({}, state, { pagination: pagi });
}

export default function createPaginationReducer<R>(actions: IReducerActionMap): IPaginationReducer<R> {
  return {
    [actions.list]: (state: IStateWithPagination<R>, { payload }) => {
      let pagi = getPagiFromState(state);
      return renderNewState(state, setNewPage(pagi, payload.pageKey));
    },
    [actions.listSuccess]: (state: IStateWithPagination<R>, { payload }) => {
      let pagi = getPagiFromState(state);
      return renderNewState(state, setPageAndSource(pagi, payload.pageKey, payload.data));
    },
    [actions.listFail]: (state: IStateWithPagination<R>, { payload }) => {
      let pagi = getPagiFromState(state);
      pagi.page[payload.pageKey].error = payload.error;
      return renderNewState(state, pagi);
    },
    [actions.update]: (state: IStateWithPagination<R>, { payload }) => {
      const pagi = getPagiFromState(state);
      pagi.source[payload.id] = payload;
      return renderNewState(state, pagi);
    },
    [actions.remove]: (state: IStateWithPagination<R>, { payload }) => {
      const pagi = getPagiFromState(state);
      delete pagi.source[payload.id];
      return renderNewState(state, pagi);
    },
  };
}
