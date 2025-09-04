import React, { useState } from 'react';
import { default as MuiTextField, TextFieldProps } from '@material-ui/core/TextField';
import { FieldWrapper } from './Field';
import { IValidator, runValidators } from '../comm/validators';
import styled from 'styled-components';
import { RED } from '../comm/color';

type ITextFieldProps = TextFieldProps & {
  value: string | number;
  onChange: (value: any) => any;
  validators?: IValidator[];
};

type ITextArrFieldProps = TextFieldProps & {
  value: string[];
  onChange: (value: any) => any;
  validators?: IValidator[];
};

export const TextField = ({ onChange, validators, ...props }: ITextFieldProps) => {
  const [touched, setTouch] = useState(false);
  const err = runValidators(props.value, validators);
  const handleChange = (e: any) => {
    onChange(e.target.value);
    setTouch(true);
  };

  return (
    <FieldWrapper>
      <MuiTextField margin="normal" onChange={handleChange} InputLabelProps={{ shrink: true }} {...props} />
      <HintText>{err && touched && err.message}</HintText>
    </FieldWrapper>
  );
};

export const TextArrField = ({ value = [], validators, onChange, ...props }: ITextArrFieldProps) => {
  const [touched, setTouch] = useState(false);
  const err = runValidators(value, validators);
  const handleChange = (e: any) => {
    onChange((e.target.value || '').split('\n'));
    setTouch(true);
  };

  return (
    <FieldWrapper>
      <MuiTextField
        value={Array.isArray(value) ? value.join('\n') : ''}
        margin="normal"
        multiline={true}
        onChange={handleChange}
        InputLabelProps={{ shrink: true }}
        {...props}
      />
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
