import React, { useState } from 'react';
import styled from 'styled-components';
import { IReactComProps } from '../../utils/types';
import { TextField } from '../../ui/TextField';
import { Button, AsyncButton } from '../../ui/Button';
import { IMember, MemberTypeList, MemberTypeInfo, Scope } from '../../interface/Member';
import { isRequired, runValidatorMap, IValidator, isEqual } from '../../comm/validators';
import { useToast } from '../../store/application/context';
import { ToastType } from '../../ui/Toast';
import { RED } from '../../comm/color';
import { IOption, SelectField } from '../../ui/SelectField';
import { isEqualArr } from '../../utils/arrOpt';

interface IMemberFormProps<R, I> extends IReactComProps {
  initVal: I;
  onCancel: () => void;
  onSubmit: (reulst: IMember) => void;
  submitText?: string;
  cancelText?: string;
  allowCancel?: boolean;
  isUpdateForm?: boolean;
}

interface IPwd {
  modified: boolean;
  val: string;
  valConfirm: string;
}

interface IMemberForm extends IMember {
  scopeType: string;
}

const validatorsMap = {
  username: [isRequired('請填寫使用者名稱')],
};

const INIT_PASSWORD = {
  modified: false,
  val: '',
  valConfirm: '',
};

const MemberDefaultScopeOptions: IOption[] = MemberTypeList.map(t => ({
  value: t.key,
  text: t.text,
}));

const MemberTypeMap = MemberTypeList.reduce(
  (m, t) => {
    m[t.key] = t;
    return m;
  },
  {} as { [key: string]: MemberTypeInfo },
);

function getScopeType(scopes: Scope[]) {
  for (const type of MemberTypeList) {
    if (isEqualArr(type.defaultScopes, scopes)) {
      return type.key;
    }
  }
  return '';
}

export function MemberForm<R, I = any>(props: IMemberFormProps<R, I>) {
  const { initVal, onSubmit, onCancel, submitText = 'OK', cancelText = 'CANCEL', allowCancel = true, isUpdateForm = false } = props;

  const pushToast = useToast();
  const [pwd, setPwd] = useState<IPwd>(INIT_PASSWORD);
  const [data, setData] = useState<IMemberForm>(initVal as any);
  const handleChange = (k: keyof IMemberForm) => (v: any) => setData({ ...data, [k]: v });
  const handlePwdChange = (k: keyof IPwd) => (v: any) => {
    setPwd({ ...pwd, [k]: v, modified: true });
  };
  const handleSubmit = () => {
    const form = data;
    if (!runValidatorMap(data, validatorsMap)) {
      return pushToast('欄位未完成', ToastType.warning);
    }
    if (pwd.modified && isConfirmPwd()) {
      form.password = pwd.val;
    }
    if (form.scopeType) {
      form.scopes = MemberTypeMap[form.scopeType].defaultScopes;
    }
    onSubmit(form);
  };

  const isConfirmPwd = () => pwd.val === pwd.valConfirm;

  return (
    <>
      <TextField label="名稱" value={data.username} onChange={handleChange('username')} validators={validatorsMap.username} />
      <TextField label="密碼" type="password" value={pwd.val} onChange={handlePwdChange('val')} />
      <TextField
        type="password"
        label="重複確認密碼"
        value={pwd.valConfirm}
        validators={[isEqual(pwd.val, '密碼不符')]}
        onChange={handlePwdChange('valConfirm')}
      />
      {isUpdateForm && (
        <SelectField
          label="修改為指定權限"
          value={data.scopeType || getScopeType(data.scopes)}
          onChange={handleChange('scopeType')}
          options={MemberDefaultScopeOptions}
        />
      )}
      <Controllers>
        {allowCancel && (
          <Button color="inherit" style={{ marginRight: 8 }} onClick={onCancel}>
            {cancelText}
          </Button>
        )}
        <AsyncButton color="primary" onClick={handleSubmit}>
          {submitText}
        </AsyncButton>
        {isUpdateForm && pwd.modified && <PwdModifyWarning>現在儲存會更改使用者密碼</PwdModifyWarning>}
      </Controllers>
    </>
  );
}

const Controllers = styled.div`
  display: flex;
  padding: 12px 4px 0 4px;
`;

const PwdModifyWarning = styled.div`
  color: ${RED};
  display: block;
  font-size: 11px;
  padding: 14px 0 0 5px;
`;
