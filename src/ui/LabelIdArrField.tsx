import React, { useState } from 'react';
import styled from 'styled-components';
import AddIcon from '@material-ui/icons/Add';
import DelIcon from '@material-ui/icons/DeleteOutline';
import { FieldWrapper, Label } from './Field';
import { LabelIdField } from './LabelIdField';
import { PRIMARY, LIGHT_GRAY } from '../comm/color';
import { LabelType } from '../interface/Label';

const styles = {
  addIcon: {
    height: 12,
    width: 12,
  },
  delIcon: {
    height: 18,
    width: 18,
    color: LIGHT_GRAY,
    padding: '24px 0 0 6px',
    cursor: 'pointer',
  },
};

interface ILabelIdArrFieldProps {
  label: string;
  labelType: LabelType;
  value: string[];
  excludeIds?: string[];
  onChange: (value: string[]) => any;
}

export const LabelIdArrField = ({ label, value, onChange, excludeIds = [], labelType }: ILabelIdArrFieldProps) => {
  const [list, setList] = useState(value);
  const handleItemOnChange = (index: number) => (val: any) => {
    list[index] = val;
    setList([...list]);
    onChange(list);
  };

  const handlePushNewItem = () => {
    setList([...list, '']);
  };

  const handleRemoveItem = (i: number) => () => {
    const toUpate = [...list.filter((_, index) => i !== index)];
    setList(toUpate);
    onChange(toUpate);
  };

  return (
    <FieldWrapper>
      <Label>{label}</Label>
      <ListWrapper>
        {list.map((deviceId, i) => (
          <ItemWrapper key={i}>
            <LabelIdField
              value={deviceId}
              labelType={labelType}
              label={`${label} - ${i + 1}`}
              onChange={handleItemOnChange(i)}
              excludeIds={[...excludeIds, ...list.slice(0, i)]}
            />
            <DelIcon style={styles.delIcon} onClick={handleRemoveItem(i)} />
          </ItemWrapper>
        ))}
        <AddBtn onClick={handlePushNewItem}>
          <AddIcon style={styles.addIcon} /> 新增更多 {label}
        </AddBtn>
      </ListWrapper>
    </FieldWrapper>
  );
};

const ItemWrapper = styled.div`
  display: flex;
`;

const ListWrapper = styled.div`
  padding: 0 0 0 12px;
  margin: 4px 0 8px 0;
  border-left: 4px solid ${LIGHT_GRAY};
`;

const AddBtn = styled.div`
  font-size: 12px;
  line-height: 12px;
  margin: 0 0 0 -8px;
  padding: 6px 10px;
  cursor: pointer;
  color: ${PRIMARY};
`;
