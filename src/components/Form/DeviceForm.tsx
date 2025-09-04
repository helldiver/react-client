import React, { useState } from 'react';
import styled from 'styled-components';
import { assign } from 'lodash';
import { IReactComProps } from '../../utils/types';
import { IDeviceInfo, InfoType } from '../../interface/DeviceInfo';
import { DeviceTypeList, deviceTypeTranslate, IDevice, IDeviceDoc } from '../../interface/Device';
import { TextField } from '../../ui/TextField';
import { Button, AsyncButton } from '../../ui/Button';
import { SelectField, IOption } from '../../ui/SelectField';
import DynamicField from '../../ui/DynamicField';
import { isRequired } from '../../comm/validators';

const DeviceTypeOptions: IOption[] = DeviceTypeList.map(type => ({
  value: type,
  text: deviceTypeTranslate(type),
}));

interface IDeviceFormProps<R, I> extends IReactComProps {
  initVal: I;
  deviceInfos?: IDeviceInfo[];
  onCancel: () => void;
  onSubmit: (result: IDevice) => void;
  submitText?: string;
  cancelText?: string;
  allowCancel?: boolean;
  isUpdateForm?: boolean;
}

export function DeviceForm<R, I = any>(props: IDeviceFormProps<R, I>) {
  const {
    initVal,
    onSubmit,
    onCancel,
    deviceInfos = [],
    submitText = 'OK',
    cancelText = 'CANCEL',
    allowCancel = true,
    isUpdateForm = false,
  } = props;

  const [data, setData] = useState<IDevice>(initVal as any);
  const [info, setInfo] = useState<{ [key: string]: any }>((initVal as any).info || {});
  const handleChange = (k: string) => (v: any) => setData({ ...data, [k]: v });
  const handleInfoChange = (k: string) => (v: any) => setInfo({ ...info, [k]: v });

  const handleSubmit = () => onSubmit(assign({}, data, { info }));

  const renderDeviceInfo = (dInfo: IDeviceInfo, i: number) => {
    const validators = [];

    if (dInfo.isRequired) {
      validators.push(isRequired(`請填寫${dInfo.name}`));
    }

    switch (dInfo.type) {
      case InfoType.deviceId:
      case InfoType.deviceIdArr:
        return (
          <DynamicField
            key={i}
            dInfo={dInfo}
            value={info[dInfo.key]}
            excludeIds={[(data as IDeviceDoc).id]}
            validators={validators}
            handleChange={handleInfoChange}
          />
        );

      default:
        return <DynamicField key={i} dInfo={dInfo} value={info[dInfo.key]} validators={validators} handleChange={handleInfoChange} />;
    }
  };

  return (
    <>
      <TextField label="編號" value={data.uid} validators={[isRequired('請填寫編號')]} onChange={handleChange('uid')} />
      <TextField label="名稱" value={data.name} validators={[isRequired('請填寫名稱')]} onChange={handleChange('name')} />
      <SelectField label="類型" value={data.type} onChange={handleChange('type')} disabled={isUpdateForm} options={DeviceTypeOptions} />

      {deviceInfos.map(renderDeviceInfo)}

      <Controllers>
        {allowCancel && (
          <Button color="inherit" style={{ marginRight: 8 }} onClick={onCancel}>
            {cancelText}
          </Button>
        )}
        <AsyncButton color="primary" onClick={handleSubmit}>
          {submitText}
        </AsyncButton>
      </Controllers>
    </>
  );
}

const Controllers = styled.div`
  display: flex;
  padding: 12px 4px 0 4px;
`;
