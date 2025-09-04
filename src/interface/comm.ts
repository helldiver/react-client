export interface ITimestamp {
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

export enum ValidatorName {
  isRequired,
  isEnglish,
  isNumber,
  inMax,
  inMin,
}

export const ValidatorNameList = [
  ValidatorName.isRequired,
  ValidatorName.isEnglish,
  ValidatorName.isNumber,
  ValidatorName.inMax,
  ValidatorName.inMin,
];
