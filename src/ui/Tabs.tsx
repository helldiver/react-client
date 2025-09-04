import React from 'react';

import { default as MuiTabs, TabsProps } from '@material-ui/core/Tabs';
import MuiTab from '@material-ui/core/Tab';

import { IReactComProps } from '../utils/types';

interface ITabPages {
  name: string;
  label: number;
}

type ITabs = IReactComProps &
  TabsProps & {
    pages: Array<ITabPages>;
    onChange: (value: number) => void;
    value: number;
  };

export const Tabs = ({ pages, value, onChange, ...props }: ITabs) => {
  const handleChange = (e: any, v: number) => {
    onChange(v);
  };
  return (
    <MuiTabs value={value} onChange={handleChange} textColor="secondary" indicatorColor="secondary" {...props}>
      {pages && pages.map((page, i) => <MuiTab label={page.name} key={i} />)}
    </MuiTabs>
  );
};
