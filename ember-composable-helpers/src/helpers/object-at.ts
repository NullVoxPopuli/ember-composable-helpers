import { helper } from '@ember/component/helper';
import { isArray as isEmberArray } from '@ember/array';

import type EmberArray from '@ember/array';

export function objectAt<T>(index: number | string, array: T[]) {
  if (!isEmberArray(array)) {
    return undefined;
  }

  index = parseInt(index as string, 10);

  // Ember arrays such as `ArrayProxy` can't be indexed.
  if (!Array.isArray(array) && 'objectAt' in array) {
    return (array as EmberArray<T>).objectAt(index);
  }

  return array[index];
}

export default helper(function <T>([index, array]: [number, T[]]):
  | T
  | undefined {
  return objectAt(index, array);
});
