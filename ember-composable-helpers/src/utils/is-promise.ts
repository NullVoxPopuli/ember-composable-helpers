import isObject from './is-object.ts';

function isPromiseLike(obj: unknown = {}) {
  return (
    typeof (obj as Promise<unknown>).then === 'function' &&
    typeof (obj as Promise<unknown>).catch === 'function'
  );
}

export default function isPromise(obj: unknown): obj is Promise<void> {
  return isObject(obj) && isPromiseLike(obj);
}
