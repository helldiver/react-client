import { isString as _isString, isDate as _isDate } from 'lodash';

export interface IValidator {
  (val: any): IValidatorReturn;
}

interface IValidatorReturn {
  isValid: boolean;
  message?: string;
}

export function runValidators(val: any, validators: IValidator[] = []): IValidatorReturn {
  for (const validator of validators) {
    const r = validator(val);
    if (!r.isValid) {
      return r;
    }
  }
  return answer(true);
}

export function runValidatorMap(form: any, validatorMap: { [key: string]: IValidator[] }): boolean {
  return Object.keys(form).every(key => runValidators(form[key], validatorMap[key]).isValid);
}

function answer(isValid: boolean, message: string = '') {
  return { isValid, message };
}

export function isNumber(msg: string): IValidator {
  return (val: any) => {
    if (isNaN(val)) {
      return answer(false, msg);
    }
    return answer(true);
  };
}

export function isString(msg: string): IValidator {
  return (val: any) => {
    if (!_isString(val)) {
      return answer(false, msg);
    }
    return answer(true);
  };
}

export function isArray(msg: string): IValidator {
  return (val: any) => {
    if (!Array.isArray(val)) {
      return answer(false, msg);
    }
    return answer(true);
  };
}

export function isRequired(msg: string): IValidator {
  return (val: any) => {
    if (Array.isArray(val) && val.length === 0) {
      return answer(false, msg);
    }
    if (!val && val !== false && val !== 0) {
      return answer(false, msg);
    }
    return answer(true);
  };
}

export function isEqual(expect: string, msg: string): IValidator {
  return (val: any) => {
    if (val !== expect) {
      return answer(false, msg);
    }
    return answer(true);
  };
}

export function isDate(msg: string): IValidator {
  return (val: any) => {
    if (!val || !_isDate(val)) {
      return answer(false, msg);
    }
    return answer(true);
  };
}

export function isBoolean(msg: string): IValidator {
  return (val: any) => {
    if (val !== false && val !== true) {
      return answer(false, msg);
    }
    return answer(true);
  };
}
