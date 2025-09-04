import React, { useState } from 'react';
import styled from 'styled-components';

import { ILabel } from '../../interface/Label';
import { useToast } from '../../store/application/context';
import { ToastType } from '../../ui/Toast';
import { IReactComProps } from '../../utils/types';
import { Button, AsyncButton } from '../../ui/Button';
import { isRequired, runValidatorMap } from '../../comm/validators';
import { ILabelInfo } from '../../interface/LabelInfo';
import DynamicField from '../../ui/DynamicField';

interface ISpaceFormProps extends IReactComProps {
  initVal: ILabel;
  labelInfos?: ILabelInfo[];
  onCancel: () => void;
  onSubmit: (reulst: ILabel) => void;
  submitText?: string;
  cancelText?: string;
  allowCancel?: boolean;
  isUpdateForm?: boolean;
}

const validatorsMap = {
  spaceUid: [isRequired('請填寫空間編號')],
  spaceName: [isRequired('請填寫空間名稱')],
};

export function SpaceForm(props: ISpaceFormProps) {
  const { initVal, onSubmit, onCancel, labelInfos = [], submitText = 'OK', cancelText = 'CANCEL', allowCancel = true } = props;

  const pushToast = useToast();
  const [info, setInfo] = useState<{ [key: string]: any }>((initVal as any).info || {});
  const handleInfoChange = (k: string) => (v: any) => setInfo({ ...info, [k]: v });
  const handleSubmit = () => {
    const toUpdate = { ...initVal, info } as ILabel;
    if (!runValidatorMap(toUpdate, validatorsMap)) {
      return pushToast('欄位未完成', ToastType.warning);
    }
    onSubmit(toUpdate);
  };

  const renderLabelInfo = (dInfo: ILabelInfo, i: number) => {
    const validators = [];

    if (dInfo.isRequired) {
      validators.push(isRequired(`請填寫${dInfo.name}`));
    }
    return <DynamicField key={i} dInfo={dInfo} value={info[dInfo.key]} validators={validators} handleChange={handleInfoChange} />;
  };

  return (
    <>
      {labelInfos.map(renderLabelInfo)}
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
