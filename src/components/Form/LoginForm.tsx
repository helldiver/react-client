import React, { useState } from 'react';
import styled from 'styled-components';
import { IReactComProps } from '../../utils/types';
import { TextField } from '../../ui/TextField';
import { AsyncButton } from '../../ui/Button';
import { isRequired } from '../../comm/validators';
import { ILoginInfo } from '../../interface/Member';

interface ILoginFormProps<R, I> extends IReactComProps {
  initVal: I;
  onSubmit: (reulst: ILoginInfo) => void;
}

const validatorsMap = {
  username: [isRequired('請正確填寫帳號')],
  password: [isRequired('請正確填寫密碼')],
};

export function LoginForm<R, I = any>(props: ILoginFormProps<R, I>) {
  const { initVal, onSubmit } = props;

  const [data, setData] = useState<ILoginInfo>(initVal as any);
  const handleChange = (k: keyof ILoginInfo) => (v: any) => setData({ ...data, [k]: v });
  const handleSubmit = () => onSubmit(data);

  return (
    <Wrapper>
      <TextField label="帳號" value={data.username} onChange={handleChange('username')} validators={validatorsMap.username} />
      <TextField
        label="密碼"
        type="password"
        value={data.password}
        onChange={handleChange('password')}
        validators={validatorsMap.password}
      />
      <Controllers>
        <AsyncButton color="primary" size="large" onClick={handleSubmit}>
          登入
        </AsyncButton>
      </Controllers>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  text-align: center;
`;

const Controllers = styled.div`
  margin-top: 1rem;
  width: 100%;
`;
