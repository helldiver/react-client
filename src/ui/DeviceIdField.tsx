import styled from 'styled-components';
import React, { useEffect, useState } from 'react';
import { FieldWrapper, Label } from './Field';
import { LIGHT_GRAY, GRAY, RED, GREEN } from '../comm/color';
import { genDevicePageKey, fetchDevices } from '../store/device/actions';
import useDeviceCtx from '../store/device/context';
import DoneIcon from '@material-ui/icons/Done';
import BlockIcon from '@material-ui/icons/Block';
import { IDevice, deviceTypeTranslate, IDeviceDoc } from '../interface/Device';
import { runValidators, IValidator } from '../comm/validators';
import { getPageByKey } from '../store/pagination';
import { IOption } from './SelectField';
import { default as MuiMenuItem } from '@material-ui/core/MenuItem';
import { default as MuiSelectField, SelectProps } from '@material-ui/core/Select';

const styles = {
  doneIcon: {
    color: GREEN,
    width: 16,
    height: 16,
    padding: '1px 3px 0 0',
  },
  blockIcon: {
    color: RED,
    width: 16,
    height: 16,
    padding: '1px 3px 0 0',
  },
  selector: {
    width: 266,
  },
};

type IDeviceIdFieldProps = SelectProps & {
  label: string;
  value: string;
  onChange: (value: string) => any;
  excludeIds?: string[];
  validators?: IValidator[];
};

export const DeviceIdField = ({ onChange, excludeIds, validators, ...props }: IDeviceIdFieldProps) => {
  const [touched, setTouch] = useState(false);
  const err = runValidators(props.value, validators);
  const handleChange = (e: any) => {
    onChange(e.target.value);
    setTouch(true);
  };

  const id = props.value;
  const deviceCtx = useDeviceCtx();
  const [deviceState] = deviceCtx;
  const device = deviceState.pagination.source[id];
  const devices = getPageByKey(deviceState.pagination, genDevicePageKey());

  useEffect(() => {
    fetchDevices(deviceCtx);
  }, [id]);

  const options: IOption[] = devices.map(d => ({
    value: d.id,
    text: `${deviceTypeTranslate(d.type)} - ${d.name}`,
  }));

  return (
    <FieldWrapper>
      <Label>{props.label}</Label>
      <MuiSelectField onChange={handleChange} {...props} style={styles.selector}>
        <MuiMenuItem value="">
          <em>尚未選擇</em>
        </MuiMenuItem>
        {options.map((o, i) => (
          <MuiMenuItem key={i} value={o.value}>
            {o.text}
          </MuiMenuItem>
        ))}
      </MuiSelectField>
      {renderHintText(id, device, excludeIds)}
      <HintText color={RED}>{err && touched && err.message}</HintText>
    </FieldWrapper>
  );
};

const renderHintText = (id: string, device: IDeviceDoc, excludeIds: string[] = []) => {
  const isEmpty = !id;
  const isValidDevcie = !!id && device;
  const isUnknowDevice = !!id && !device;
  const inInValidDevice = isValidDevcie && excludeIds.indexOf(device.id) !== -1;

  if (isEmpty) {
    return <HintText>請輸入裝置編號</HintText>;
  }
  if (isUnknowDevice) {
    return <HintText color={RED}>未知的裝置！</HintText>;
  }
  if (inInValidDevice) {
    return (
      <HintText color={RED}>
        <Wrapper>
          <BlockIcon style={styles.blockIcon} />
          <span>{`重複或不可使用`}</span>
        </Wrapper>
      </HintText>
    );
  }
  if (isValidDevcie) {
    return (
      <HintText color={GRAY}>
        <Wrapper>
          <DoneIcon style={styles.doneIcon} />
          <span>ok</span>
        </Wrapper>
      </HintText>
    );
  }
  return <HintText>請輸入裝置編號</HintText>;
};

const HintText = styled.span<{ color?: string }>`
  display: block;
  margin: 0;
  font-size: 12px;
  color: ${p => p.color || LIGHT_GRAY};
`;

const Wrapper = styled.div`
  display: flex;
`;
