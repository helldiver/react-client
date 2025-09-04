export const ERROR_CODE = {
  unknown: 10001,
  docNotFound: 10002,
  unauthorized: 10003,
  reqValidationFail: 10010,
};

export const ERROR_DICTIONARY = {
  [ERROR_CODE.unknown]: '未知的錯誤',
  [ERROR_CODE.docNotFound]: '找不到對應的資料',
  [ERROR_CODE.unauthorized]: '尚未登入或缺乏對應的權限',
  [ERROR_CODE.reqValidationFail]: '資料格式驗證錯誤',
};

export interface IErrRes {
  code: number;
  message: string;
}

export function getResErrMsg(res: IErrRes): string {
  let msg = ERROR_DICTIONARY[res.code] || '未知的錯誤編號';

  if (res.code === ERROR_CODE.reqValidationFail) {
    msg = `${msg} ${res.message}`;
  }

  return msg;
}
