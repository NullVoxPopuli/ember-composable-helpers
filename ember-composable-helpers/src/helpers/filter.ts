import { helper } from '@ember/component/helper';
import asArray from '../utils/as-array.ts';

export function filter<T>([callback, array]: [
  (value: T, index: number, array: T[]) => value is T,
  T[],
]) {
  if (!callback || !array) {
    return [];
  }

  return asArray(array).filter(callback);
}

export default helper(filter);
