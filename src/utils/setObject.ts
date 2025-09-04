import { merge } from 'lodash';

export function setWithPath<O = any>(obj: O, p: string, v: any): O {
  const path = p.split('.').reverse();
  const patch = path.reduce((o, key) => {
    return { [key]: o };
  }, v);
  return merge(obj, patch);
}
