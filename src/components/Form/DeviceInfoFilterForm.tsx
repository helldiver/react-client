import React, { useState } from 'react';

import styled from 'styled-components';

import { AsyncButton } from '../../ui/Button';
import { TextField } from '../../ui/TextField';
import { IDeviceInfoListQuery } from '../../store/deviceInfo/actions';

import { IQuery } from '../../interface/Applications';

interface IDeviceInfoFilterForm {
  initVal: IQuery;
  onSubmit: (q: IDeviceInfoListQuery) => void;
  submitText?: string;
}

export function DeviceInfoFilterForm(props: IDeviceInfoFilterForm) {
  const { onSubmit, submitText, initVal } = props;
  const [query, setQuery] = useState(initVal as any);

  const handleQueryChange = (k: string) => (v: any) => setQuery({ ...query, [k]: v });

  const handleSubmit = () => {
    onSubmit({ key: query.key || '', name: query.name || '' });
  };

  return (
    <Controllers>
      <TextField label="鍵值" value={query.key} onChange={handleQueryChange('key')} style={styles.textField} />
      <TextField label="名稱" value={query.name} onChange={handleQueryChange('name')} style={styles.textField} />
      <AsyncButton onClick={handleSubmit} style={styles.AsyncButton}>
        {submitText}
      </AsyncButton>
    </Controllers>
  );
}

const Controllers = styled.div`
  display: flex;
  padding: 12px 4px 0 4px;
  justify-content: flex-end;
`;

const styles = {
  AsyncButton: {
    padding: '12px 10px',
    margin: 'auto 0',
  },
  textField: {
    marginRight: '20px',
  },
};
