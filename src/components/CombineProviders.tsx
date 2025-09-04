import React from 'react';
import { IReactComProps } from '../utils/types';

export interface ICtxProviderInitor {
  ctx: React.Context<any>;
  val: any;
}

interface ICtxProvidersProps extends IReactComProps {
  providers: ICtxProviderInitor[];
}

export const CombineProviders = ({ children, providers }: ICtxProvidersProps) => {
  return providers.reduce((stack, { ctx, val }) => <ctx.Provider value={val}>{stack}</ctx.Provider>, children) as JSX.Element;
};
