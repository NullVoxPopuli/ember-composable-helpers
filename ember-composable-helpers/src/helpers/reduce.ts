import { helper } from '@ember/component/helper';
import asArray from '../utils/as-array.ts';

export function reduce<T>([callback, initialValue, array]: [
  (previousValue: T, currentValue: T, currentIndex: number, array: T[]) => T,
  T,
  T[],
]) {
  if (!callback) {
    return [];
  }

  return asArray(array).reduce(callback, initialValue);
}

export default helper(reduce);
