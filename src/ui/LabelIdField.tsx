import styled from 'styled-components';
import React, { useEffect, useState } from 'react';
import { FieldWrapper, Label } from './Field';
import { LIGHT_GRAY, GRAY, RED, GREEN } from '../comm/color';
import { genLabelPageKey, fetchLabels } from '../store/label/actions';
import useLabelCtx from '../store/label/context';
import DoneIcon from '@material-ui/icons/Done';
import BlockIcon from '@material-ui/icons/Block';
import { ILabel, LabelType, ILabelDoc } from '../interface/Label';
import { runValidators, IValidator } from '../comm/validators';
import { default as MuiMenuItem } from '@material-ui/core/MenuItem';
import { default as MuiSelectField, SelectProps } from '@material-ui/core/Select';
import { getPageByKey } from '../store/pagination';
import { IOption } from './SelectField';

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

type ITextFieldProps = SelectProps & {
  label: string;
  value: string;
  labelType: LabelType;
  onChange: (value: string) => any;
  excludeIds?: string[];
  validators?: IValidator[];
};

export const LabelIdField = ({ onChange, excludeIds, validators, labelType, ...props }: ITextFieldProps) => {
  const [touched, setTouch] = useState(false);
  const err = runValidators(props.value, validators);
  const handleChange = (e: any) => {
    onChange(e.target.value);
    setTouch(true);
  };

  const id = props.value;
  const labelCtx = useLabelCtx();
  const [labelState] = labelCtx;
  const label = labelState.pagination.source[id];
  const labelList = getPageByKey(labelState.pagination, genLabelPageKey());
  const options: IOption[] = labelList.map(s => ({
    value: s.id,
    text: `${s.info.spaceUid} - ${s.info.spaceName}`,
  }));

  useEffect(() => {
    fetchLabels(labelCtx, labelType);
  }, []);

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
      {renderHintText(id, label, excludeIds)}
      <HintText color={RED}>{err && touched && err.message}</HintText>
    </FieldWrapper>
  );
};

const renderHintText = (id: string, label: ILabelDoc, excludeIds: string[] = []) => {
  const isEmpty = !id;
  const isValidDevcie = !!id && label;
  const isUnknowLabel = !!id && !label;
  const inInValidLabel = isValidDevcie && excludeIds.indexOf(label.id) !== -1;

  if (isEmpty) {
    return <HintText>請選取空間</HintText>;
  }
  if (isUnknowLabel) {
    return <HintText color={RED}>未知的空間！</HintText>;
  }
  if (inInValidLabel) {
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
  return <HintText>請輸入空間編號</HintText>;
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
