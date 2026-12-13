import { helper } from '@ember/component/helper';
import { get } from '@ember/object';
import asArray from '../utils/as-array.ts';

export function mapBy<T extends object, K extends keyof T>([byPath, array]: [
  K,
  T[],
]) {
  if (byPath == null || byPath === '') {
    return [];
  }

  return asArray(array).map((item) => get(item, byPath));
}

export default helper(mapBy);
