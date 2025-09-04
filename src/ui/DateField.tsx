import React, { useState } from 'react';
import 'date-fns';
import zhTW from 'date-fns/locale/zh-CN';
import format from 'date-fns/format';
import styled from 'styled-components';
import DateFnsUtils from '@date-io/date-fns';
import { MuiPickersUtilsProvider, DatePicker, DatePickerProps } from '@material-ui/pickers';

import { RED } from '../comm/color';
import { FieldWrapper } from './Field';
import { IValidator, runValidators } from '../comm/validators';

type IDateFieldProps = DatePickerProps & {
  onChange: (value: any) => any;
  validators?: IValidator[];
};

export const DateField = ({ onChange, value, label, validators, style, ...props }: IDateFieldProps) => {
  const [touched, setTouch] = useState(false);
  const err = runValidators(value, validators);
  const handleChange = (d: any) => {
    onChange(new Date(d));
    setTouch(true);
  };
  return (
    <div style={style}>
      <FieldWrapper>
        <MuiPickersUtilsProvider utils={DateFnsUtils} locale={zhTW}>
          <DatePicker
            margin="normal"
            labelFunc={d => format(d, 'yyyy/MM/dd')}
            label={label}
            value={value}
            onChange={handleChange}
            disableFuture
          />
        </MuiPickersUtilsProvider>
        <HintText>{err && touched && err.message}</HintText>
      </FieldWrapper>
    </div>
  );
};

const HintText = styled.div`
  color: ${RED};
  font-size: 8px;
  margin: -8px 0 0 0;
  height: 18px;
`;
