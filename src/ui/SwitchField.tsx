import React, { useState } from 'react';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import { default as MuiSwitchField, SwitchProps } from '@material-ui/core/Switch';
import { FieldWrapper } from './Field';
import { RED } from '../comm/color';
import { runValidators, IValidator } from '../comm/validators';
import styled from 'styled-components';

type ISwitchFieldProps = SwitchProps & {
  label: string;
  value: boolean;
  onChange: (value: any) => any;
  validators?: IValidator[];
};

export const SwitchField = ({ onChange, value, label, validators, ...props }: ISwitchFieldProps) => {
  const [touched, setTouch] = useState(false);
  const err = runValidators(value, validators);
  const handleChange = () => {
    onChange(!value);
    setTouch(true);
  };

  return (
    <FieldWrapper>
      <FormControlLabel label={label} control={<MuiSwitchField checked={value} onChange={handleChange} {...props} />} />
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
