import { LabelType } from './Label';
import { ITimestamp } from './comm';

export enum InfoType {
  boolean,
  number,
  string,
  stringArr,
}

export const InfoTypeList = [InfoType.boolean, InfoType.number, InfoType.string, InfoType.stringArr];

const INFOTYPE_DICTIONARY = {
  [InfoType.boolean]: '布林值',
  [InfoType.number]: '數值',
  [InfoType.string]: '文字',
  [InfoType.stringArr]: '多筆文字',
};

export function infoTypeTranslate(infoType: InfoType = 999): string {
  return INFOTYPE_DICTIONARY[infoType] || '';
}

export interface ILabelInfo {
  key: string;
  name: string;
  type: InfoType;
  isRequired: boolean;
  enums?: string[];
  labelType: LabelType;
}

export interface ILabelInfoDoc extends ILabelInfo, ITimestamp {
  id: string;
}
