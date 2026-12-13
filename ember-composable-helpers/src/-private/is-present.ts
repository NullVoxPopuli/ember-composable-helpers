import { get } from '@ember/object';

/**
 * The same checks as `isPresent` from `@ember/utils`, which Ember 7.5 deprecates:
 * `null`, `undefined`, blank strings and objects with a `size` or `length` of 0
 * are not present.
 */
export default function isPresent<T>(value: T): value is NonNullable<T> {
  if (value === null || value === undefined) {
    return false;
  }

  if (typeof value === 'string') {
    return value.trim() !== '';
  }

  if (typeof value !== 'object') {
    return true;
  }

  const count = readCount(value, 'size') ?? readCount(value, 'length');

  return count === undefined || Boolean(count);
}

function readCount(value: object, key: string): number | undefined {
  // A proxy doesn't have its content's keys, only `get` finds those.
  const count: unknown =
    key in value ? (value as Record<string, unknown>)[key] : get(value, key);

  return typeof count === 'number' ? count : undefined;
}
