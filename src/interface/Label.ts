import { ITimestamp } from './comm';
import { ILabelInfo } from './LabelInfo';

export enum LabelType {
  space = 'space',
}

export const LabelTypeList = [LabelType.space];

const DEVICETYPE_DICTIONARY = {
  [LabelType.space]: '空間',
};

export function labelTypeTranslate(dt: LabelType): string {
  return dt ? DEVICETYPE_DICTIONARY[dt] || '' : '';
}

export interface ILabel {
  info: {
    [key: string]: any;
  };
  labelInfos?: ILabelInfo[];
}

export interface ILabelDoc extends ILabel, ITimestamp {
  id: string;
  type: LabelType;
}
