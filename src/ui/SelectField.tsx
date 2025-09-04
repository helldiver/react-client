import React, { useState } from 'react';
import { default as MuiMenuItem } from '@material-ui/core/MenuItem';
import { default as MuiSelectField, SelectProps } from '@material-ui/core/Select';

import { RED } from '../comm/color';
import { Label, FieldWrapper } from './Field';
import { IValidator, runValidators } from '../comm/validators';
import styled from 'styled-components';

export type IOption = {
  value: any;
  text: string;
};

type ISelectFieldProps = SelectProps & {
  onChange: (value: any) => any;
  options: IOption[];
  label: string;
  validators?: IValidator[];
};

export const SelectField = ({ options = [], label, onChange, validators, ...props }: ISelectFieldProps) => {
  const [touched, setTouch] = useState(false);
  const err = runValidators(props.value, validators);
  const handleChange = (e: any) => {
    onChange(e.target.value);
    setTouch(true);
  };

  return (
    <FieldWrapper>
      <Label>{label}</Label>
      <MuiSelectField onChange={handleChange} {...props} style={{ width: '166px' }}>
        <MuiMenuItem disabled value="">
          <em>尚未選擇</em>
        </MuiMenuItem>
        {options.map((o, i) => (
          <MuiMenuItem key={i} value={o.value}>
            {o.text}
          </MuiMenuItem>
        ))}
      </MuiSelectField>
      <HintText>{err && touched && err.message}</HintText>
    </FieldWrapper>
  );
};

const HintText = styled.div`
  color: ${RED};
  font-size: 8px;
  margin: -8px 0 0 0;
  height: 18px;
`;
