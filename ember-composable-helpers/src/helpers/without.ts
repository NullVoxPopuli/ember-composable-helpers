import { helper } from '@ember/component/helper';
import { isArray as isEmberArray } from '@ember/array';

export function without<T>(needle: T, haystack: T[]) {
  if (!isEmberArray(haystack)) {
    return false;
  }

  if (isEmberArray(needle) && needle.length) {
    return haystack.reduce<T[]>((acc, val) => {
      return (needle as T[]).includes(val) ? acc : acc.concat(val);
    }, []);
  }

  if (!haystack.includes(needle)) {
    return haystack;
  }

  // `includes` rather than `!==`, so `NaN` is removed too.
  return haystack.filter((item) => ![needle].includes(item));
}

export default helper(function <T>([needle, haystack]: [T | T[], T[]]) {
  return without(needle, haystack);
});
