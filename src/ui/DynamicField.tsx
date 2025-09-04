import React from 'react';
import { omit, assign } from 'lodash';
import { InfoType, IDeviceInfo } from '../interface/DeviceInfo';
import { TextField, TextArrField } from './TextField';
import { SelectField, IOption } from './SelectField';
import { SwitchField } from './SwitchField';
import { IReactComProps } from '../utils/types';
import { DateField } from './DateField';
import { DeviceIdField } from './DeviceIdField';
import { DeviceIdArrField } from './DeviceIdArrField';
import { LabelIdField } from './LabelIdField';
import { LabelIdArrField } from './LabelIdArrField';
import { LabelType } from '../interface/Label';
import { ILabelInfo } from '../interface/LabelInfo';

const DEFAULT_VAL: { [key: number]: any } = {
  [InfoType.date]: Date.now(),
  [InfoType.number]: 0,
  [InfoType.string]: '',
  [InfoType.stringArr]: [],
  [InfoType.deviceId]: '',
  [InfoType.deviceIdArr]: [''],
  [InfoType.spaceId]: '',
  [InfoType.spaceIdArr]: [''],
  [InfoType.boolean]: false,
};

interface IDynamicField extends IReactComProps {
  value: any;
  dInfo: IDeviceInfo | ILabelInfo;
  handleChange: (key: string) => (val: any) => any;
  [key: string]: any;
}

export default function DynamicField(props: IDynamicField) {
  const {
    value,
    dInfo,
    handleChange,
    dInfo: { key, type, name },
  } = props;
  const currVal = value || DEFAULT_VAL[type];

  if (Array.isArray(dInfo.enums) && dInfo.enums.length > 0) {
    const options: IOption[] = dInfo.enums.map(v => ({ value: v, text: v }));
    return <DynamicSelectField options={options} {...props as any} />;
  }

  const fieldProps = assign(omit(props, ['handleChange', 'value', 'options', 'dInfo']), {
    label: dInfo.isRequired ? `${name} (必填)` : name,
    value: currVal,
    onChange: handleChange(key),
  });

  switch (type) {
    case InfoType.boolean:
      return <SwitchField {...fieldProps} />;
    case InfoType.date:
      return <DateField {...fieldProps} />;
    case InfoType.stringArr:
      return <TextArrField {...fieldProps} />;
    case InfoType.number:
      return <TextField {...fieldProps} type="number" />;
    case InfoType.string:
      return <TextField {...fieldProps} />;
    case InfoType.deviceId:
      return <DeviceIdField {...fieldProps} />;
    case InfoType.deviceIdArr:
      return <DeviceIdArrField {...fieldProps} />;
    case InfoType.spaceId:
      return <LabelIdField labelType={LabelType.space} {...fieldProps} />;
    case InfoType.spaceIdArr:
      return <LabelIdArrField labelType={LabelType.space} {...fieldProps} />;
    default:
      throw new Error(`DynamicField unsupported type: ${type}`);
  }
}

interface IDynamicSelectField extends IDynamicField {
  options: IOption[];
}

function DynamicSelectField(props: IDynamicSelectField) {
  const {
    value,
    handleChange,
    dInfo: { key, type, name, isRequired },
  } = props;

  const currVal = value || DEFAULT_VAL[type];

  const fieldProps = assign(omit(props, ['handleChange', 'value', 'dInfo']), {
    label: isRequired ? `${name} (必填)` : name,
    value: currVal,
    onChange: handleChange(key),
  });

  switch (type) {
    case InfoType.number:
    case InfoType.string:
      return <SelectField {...fieldProps} />;
    case InfoType.stringArr:
    case InfoType.spaceId:
    case InfoType.spaceIdArr:
    case InfoType.deviceId:
    case InfoType.deviceIdArr:
    case InfoType.date:
    case InfoType.boolean:
    default:
      throw new Error(`DynamicSelectField unsupported type: ${type}`);
  }
}
