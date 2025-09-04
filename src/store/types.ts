export interface IAction<P = any> {
  type: string;
  payload?: P;
}

export interface IReducer<S = any, P = any> {
  (state: S, action: IAction<P>): S;
}

export interface IReducerMap<S = any> {
  [key: string]: IReducer<S>;
}

export interface IGeneralError {
  code: number;
  message: string;
}

export interface IRemoteData<P> {
  isLoading: boolean;
  error: IGeneralError | null;
  payload: P;
}
