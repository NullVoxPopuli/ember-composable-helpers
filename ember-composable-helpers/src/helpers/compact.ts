import { helper } from '@ember/component/helper';
import { isArray } from '@ember/array';
import isPresent from '../-private/is-present.ts';

export function compact<T>([value]: [T[]]): T[] {
  let array;
  if (Array.isArray(value) || isArray(value)) {
    array = value;
  } else {
    array = [value];
  }

  return array.filter((item) => isPresent(item));
}

export default helper(compact);
