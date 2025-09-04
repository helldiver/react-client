import { IGeneralError } from './types';

interface IPageInfo {
  isLoading: boolean;
  error: IGeneralError | null;
  index: string[];
}

export interface IPagination<R = any> {
  page: {
    [key: string]: IPageInfo;
  };
  source: {
    [key: string]: R;
  };
}

export function initPagi() {
  return {
    page: {},
    source: {},
  };
}

export function initPageInfo(isLoading: boolean = false): IPageInfo {
  return {
    isLoading,
    index: [],
    error: null,
  };
}

export function getPageInfoByKey(pagi: IPagination, pageKey: string): IPageInfo {
  return pagi.page[pageKey] || null;
}

export function getPageByKey(pagi: IPagination, pageKey: string) {
  const info = getPageInfoByKey(pagi, pageKey);
  if (!info) {
    return [];
  }

  const reduceListByIndex = (list: any[], id: string) => {
    list.push(pagi.source[id]);
    return list;
  };
  return info.index.reduce(reduceListByIndex, []).filter(Boolean);
}

export function setNewPage(pagi: IPagination, pageKey: string, isLoading: boolean = false) {
  pagi.page[pageKey] = initPageInfo(isLoading);
  return pagi;
}

type Doc = {
  id: string;
};

export function setPageAndSource(pagi: IPagination, pageKey: string, list: any[]) {
  if (!pagi.page[pageKey]) {
    pagi.page[pageKey] = initPageInfo();
  }

  pagi.page[pageKey].index = list.map(({ id }: Doc) => id);

  for (let item of list) {
    pagi.source[item.id] = { ...item };
  }
  return pagi;
}
