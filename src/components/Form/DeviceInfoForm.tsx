import React, { useState } from 'react';
import styled from 'styled-components';
import { IReactComProps } from '../../utils/types';
import { TextField, TextArrField } from '../../ui/TextField';
import { Button, AsyncButton } from '../../ui/Button';
import { SelectField, IOption } from '../../ui/SelectField';
import { infoTypeTranslate, InfoTypeList, IDeviceInfo, InfoType } from '../../interface/DeviceInfo';
import { DeviceTypeList, deviceTypeTranslate } from '../../interface/Device';
import { isRequired, isNumber, runValidatorMap } from '../../comm/validators';
import { SwitchField } from '../../ui/SwitchField';
import { useToast } from '../../store/application/context';
import { ToastType } from '../../ui/Toast';

const DeviceTypeOptions: IOption[] = DeviceTypeList.map(type => ({
  value: type,
  text: deviceTypeTranslate(type),
}));

const DeviceInfoTypeOptions: IOption[] = InfoTypeList.map(type => ({
  value: type,
  text: infoTypeTranslate(type),
}));

interface IDeviceInfoFormProps<R, I> extends IReactComProps {
  initVal: I;
  onCancel: () => void;
  onSubmit: (reulst: IDeviceInfo) => void;
  submitText?: string;
  cancelText?: string;
  allowCancel?: boolean;
  isUpdateForm?: boolean;
}

const validatorsMap = {
  deviceType: [isRequired('請選擇裝置類型')],
  key: [isRequired('請填寫鍵值')],
  name: [isRequired('請填寫名稱')],
  type: [isRequired('請選擇資料類型')],
  index: [isNumber('必須是數字')],
};

const ALLOW_USE_ENUMS = [InfoType.string];

export function DeviceInfoForm<R, I = any>(props: IDeviceInfoFormProps<R, I>) {
  const { initVal, onSubmit, onCancel, submitText = 'OK', cancelText = 'CANCEL', allowCancel = true, isUpdateForm = false } = props;

  const pushToast = useToast();
  const [data, setData] = useState<IDeviceInfo>(initVal as any);
  const [useEnums, setUseEnums] = useState<boolean>(false);
  const handleChange = (k: keyof IDeviceInfo) => (v: any) => setData({ ...data, [k]: v });
  const handleSubmit = () => {
    if (!runValidatorMap(data, validatorsMap)) {
      return pushToast('欄位未完成', ToastType.warning);
    }
    onSubmit(data);
  };

  const isUsingEnums = Array.isArray(data.enums) && data.enums.length > 0;

  return (
    <>
      <SelectField
        label="應用裝置類型"
        value={data.deviceType}
        options={DeviceTypeOptions}
        disabled={isUpdateForm}
        onChange={handleChange('deviceType')}
        validators={validatorsMap.deviceType}
      />
      <TextField label="鍵值" value={data.key} disabled={isUpdateForm} onChange={handleChange('key')} validators={validatorsMap.key} />
      <TextField label="名稱" value={data.name} onChange={handleChange('name')} validators={validatorsMap.name} />
      <SelectField
        label="資料類型"
        value={data.type}
        disabled={isUpdateForm}
        onChange={handleChange('type')}
        options={DeviceInfoTypeOptions}
        validators={validatorsMap.type}
      />
      <TextField label="預設值" value={data.default || ''} onChange={handleChange('default')} />
      <TextField label="排序" type="number" value={data.index} onChange={handleChange('index')} validators={validatorsMap.index} />
      <SwitchField label="必填" color="secondary" value={data.isRequired} onChange={handleChange('isRequired')} />
      <SwitchField label="顯示於裝置列表" color="primary" value={data.visibleOnTable} onChange={handleChange('visibleOnTable')} />
      {ALLOW_USE_ENUMS.indexOf(data.type) !== -1 && (
        <>
          <SwitchField color="primary" label="使用選單" value={useEnums || isUsingEnums} onChange={() => setUseEnums(!useEnums)} />
          {(useEnums || isUsingEnums) && (
            <TextArrField label="選單選項" value={data.enums || []} onChange={handleChange('enums')} validators={validatorsMap.name} />
          )}
        </>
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
      </Controllers>
    </>
  );
}

const Controllers = styled.div`
  display: flex;
  padding: 12px 4px 0 4px;
`;
